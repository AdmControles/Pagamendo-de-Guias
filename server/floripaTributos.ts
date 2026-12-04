import crypto from 'node:crypto';
import type {
  ConsultaGuiaResponse,
  EmissaoGuiaResponse,
  EtapaExecucao,
  ImovelInfo,
  LancamentoItem,
  TipoLancamento,
} from '../src/types/tributos.ts';

const PORTAL_API = 'https://api-cidadaodigital.betha.cloud/api/portal';
const GUIAS_API = 'https://api-arrecadacao-emissao-guias-v2.betha.cloud/emissao-guias-v2/api';
const PORTAL_ORIGIN = 'https://tributos.floripa.sc.gov.br';
const PORTAL_REFERER = 'https://tributos.floripa.sc.gov.br/';
const SERVICO_SLUG = 'emissao-de-guias-iptu';

interface RawServico {
  id: string;
  titulo: string;
}

interface RawPublicSolicitacao {
  solicitacaoId: string;
  token: string;
}

interface RawConfig {
  conveniosPorTipo?: Record<string, string>;
  mascaraInscricao?: string;
  botaoUnificada?: boolean;
  abreviaturaCreditos?: string[];
}

interface RawCaptcha {
  habilitado: boolean;
  token?: string;
  salt?: string;
  challenge?: string;
  maximo?: number;
  expiraEm?: string;
}

interface RawDebito {
  id: number;
  situacao?: string;
  dataVencimento: string;
  valorLancado?: number;
  valorDesconto?: number;
  valorBeneficio?: number;
  valorJuro?: number;
  valorMulta?: number;
  valorCorrecao?: number;
  valorDevido?: number;
  numeroParcela?: number;
  ano: number;
  abreviatura?: string;
  descricaoCredito?: string;
  tipoReferente?: string;
  codigoReferente?: string;
  possuiAcrescimo?: boolean;
  totalParcelas?: number | null;
}

interface RawGuiaEmitida {
  idDebito?: number;
  urlDocumento?: string;
  protocoloEmissao?: string;
  representacaoNumerica?: string;
  valorDocumento?: number;
  dataVencimento?: string;
}

function baseHeaders(token?: string): Record<string, string> {
  const headers: Record<string, string> = {
    Origin: PORTAL_ORIGIN,
    Referer: PORTAL_REFERER,
    Accept: 'application/json',
    'Content-Type': 'application/json',
  };
  if (token) {
    headers.token = token;
  }
  return headers;
}

async function fetchJson<T>(url: string, init: RequestInit = {}): Promise<T> {
  const response = await fetch(url, {
    ...init,
    signal: AbortSignal.timeout(15000),
  });

  if (!response.ok) {
    let message = `Erro HTTP ${response.status} ao consultar serviço oficial.`;
    try {
      const body = (await response.json()) as { mensagem?: string; error?: string };
      if (typeof body?.mensagem === 'string' && body.mensagem.trim()) {
        message = body.mensagem.trim();
      } else if (typeof body?.error === 'string' && body.error.trim()) {
        message = body.error.trim();
      }
    } catch {
      // Ignore parse errors on error payloads
    }
    const err = new Error(message) as Error & { statusCode?: number };
    err.statusCode = response.status;
    throw err;
  }

  return (await response.json()) as T;
}

function solveProofOfWork(salt: string, challenge: string, maximo: number): number | null {
  const normalizedTarget = challenge.trim().toLowerCase();
  for (let n = 0; n <= maximo; n++) {
    const hash = crypto.createHash('sha256').update(`${salt}${n}`).digest('hex');
    if (hash === normalizedTarget) {
      return n;
    }
  }
  return null;
}

function formatInscricaoWithMask(raw: string, mask: string): string {
  const cleaned = raw.trim();
  if (!mask || /[.]/.test(cleaned)) {
    return cleaned;
  }
  const digits = cleaned.replace(/\D/g, '');
  let idx = 0;
  let formatted = '';
  for (const ch of mask) {
    if (idx >= digits.length) break;
    if (ch === '0' || ch === '9' || ch === '#') {
      formatted += digits[idx++];
    } else {
      formatted += ch;
    }
  }
  if (idx < digits.length) {
    formatted += digits.slice(idx);
  }
  return formatted || cleaned;
}

function computeValorFinal(d: RawDebito): number {
  const raw =
    (d.valorLancado ?? 0) +
    (d.valorJuro ?? 0) +
    (d.valorMulta ?? 0) +
    (d.valorCorrecao ?? 0) -
    (d.valorDesconto ?? 0) -
    (d.valorBeneficio ?? 0);
  return Math.round(Math.max(0, raw) * 100) / 100;
}

function computeDescontoPercentual(
  valorLancado?: number,
  valorBeneficio?: number,
  valorDesconto?: number,
): number | null {
  const desc = valorDesconto ?? 0;
  const base = (valorLancado ?? 0) - (valorBeneficio ?? 0);
  if (desc <= 0 || base <= 0) return null;
  const pct = Math.round((desc / base) * 1000) / 10;
  return pct > 0 ? pct : null;
}

function computeStatusVencimento(isoDate: string): 'VENCIDO' | 'A_VENCER' {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const parts = isoDate.split('-').map(Number);
  if (parts.length !== 3 || parts.some(Number.isNaN)) return 'A_VENCER';
  const [y, m, day] = parts;
  return new Date(y, m - 1, day) < today ? 'VENCIDO' : 'A_VENCER';
}

function mapDebito(
  d: RawDebito,
  conveniosPorTipo: Record<string, string>,
  parcelasPorTributo: Map<string, number>,
): LancamentoItem {
  const abreviatura = (d.abreviatura ?? '').trim();
  const tipo: TipoLancamento = d.possuiAcrescimo ? 'PARCELA' : 'COTA_UNICA';
  const descontoPercentual =
    tipo === 'COTA_UNICA'
      ? computeDescontoPercentual(d.valorLancado, d.valorBeneficio, d.valorDesconto)
      : null;

  const totalParcelas =
    tipo === 'PARCELA' ? (d.totalParcelas ?? parcelasPorTributo.get(abreviatura) ?? 1) : null;
  const numeroParcela = tipo === 'PARCELA' ? (d.numeroParcela ?? 1) : null;

  let parcelaLabel: string;
  if (tipo === 'COTA_UNICA') {
    parcelaLabel =
      descontoPercentual !== null
        ? `Única ${String(descontoPercentual).replace('.', ',')}%`
        : 'Única';
  } else {
    parcelaLabel = `${String(numeroParcela ?? 1).padStart(2, '0')}/${String(totalParcelas ?? 1).padStart(2, '0')}`;
  }

  const valorFinal =
    tipo === 'COTA_UNICA' ? computeValorFinal(d) : (d.valorDevido ?? d.valorLancado ?? 0);

  const rawConvenio = conveniosPorTipo[`NORMAL_${abreviatura}`];
  const parsedConvenio = rawConvenio ? Number.parseInt(rawConvenio, 10) : Number.NaN;

  return {
    id: d.id,
    ano: d.ano,
    abreviatura: abreviatura || 'OUTROS',
    descricaoCredito: (d.descricaoCredito ?? abreviatura) || 'Tributo Municipal',
    tipo,
    parcela: parcelaLabel,
    numeroParcela,
    totalParcelas,
    dataVencimento: d.dataVencimento,
    situacao: d.situacao ?? 'ABERTO',
    statusVencimento: computeStatusVencimento(d.dataVencimento),
    valorLancado: d.valorLancado ?? 0,
    valorDesconto: d.valorDesconto ?? 0,
    valorBeneficio: d.valorBeneficio ?? 0,
    valorJuro: d.valorJuro ?? 0,
    valorMulta: d.valorMulta ?? 0,
    valorCorrecao: d.valorCorrecao ?? 0,
    valorDevido: d.valorDevido ?? valorFinal,
    valorFinal,
    descontoPercentual,
    convenioId: Number.isNaN(parsedConvenio) ? null : parsedConvenio,
    codigoReferente: d.codigoReferente ?? '',
    tipoReferente: d.tipoReferente ?? 'IMOVEIS',
  };
}

export async function consultarGuiaUnica20(inscricaoInput: string): Promise<ConsultaGuiaResponse> {
  const etapas: EtapaExecucao[] = [];

  // 1. Acessar o serviço em DESTAQUES: Emissão de Guias - IPTU, TCRS e COSISP
  let t0 = Date.now();
  const servico = await fetchJson<RawServico>(`${PORTAL_API}/servicos/${SERVICO_SLUG}/slug`, {
    headers: baseHeaders(),
  });
  etapas.push({
    ordem: 1,
    titulo: 'Destaques · Serviço localizado',
    detalhe: `${servico.titulo}`,
    duracaoMs: Date.now() - t0,
  });

  // 2. Clicar em "Iniciar" (cria solicitação pública e recebe token de sessão)
  t0 = Date.now();
  const solicitacao = await fetchJson<RawPublicSolicitacao>(`${PORTAL_API}/solicitacoes/publica`, {
    method: 'POST',
    headers: baseHeaders(),
    body: JSON.stringify({ servico: { id: servico.id } }),
  });
  etapas.push({
    ordem: 2,
    titulo: 'Iniciar · Sessão pública aberta',
    detalhe: `Solicitação ${solicitacao.solicitacaoId}`,
    duracaoMs: Date.now() - t0,
  });

  const authHeaders = baseHeaders(solicitacao.token);

  // 3. Carregar configurações e desafio de Verificação de Segurança
  t0 = Date.now();
  const [config, captcha] = await Promise.all([
    fetchJson<RawConfig>(`${GUIAS_API}/config`, { headers: authHeaders }),
    fetchJson<RawCaptcha>(`${GUIAS_API}/captcha`, { headers: authHeaders }),
  ]);

  const inscricaoFormatada = formatInscricaoWithMask(
    inscricaoInput,
    config.mascaraInscricao ?? '',
  );

  const imovelParams = new URLSearchParams({ inscricao: inscricaoFormatada });

  if (captcha.habilitado) {
    if (!captcha.token || !captcha.salt || !captcha.challenge || captcha.maximo == null) {
      throw new Error('Desafio de verificação de segurança incompleto retornado pelo portal.');
    }
    const solucao = solveProofOfWork(captcha.salt, captcha.challenge, captcha.maximo);
    if (solucao === null) {
      throw new Error('Não foi possível resolver a verificação de segurança automática.');
    }
    imovelParams.set('captchaToken', captcha.token);
    imovelParams.set('captchaSolucao', String(solucao));
    etapas.push({
      ordem: 3,
      titulo: 'Verificação de segurança concluída',
      detalhe: `Desafio SHA-256 resolvido (prova ${solucao})`,
      duracaoMs: Date.now() - t0,
    });
  } else {
    etapas.push({
      ordem: 3,
      titulo: 'Verificação de segurança dispensada',
      detalhe: 'Portal sem exigência ativa no momento',
      duracaoMs: Date.now() - t0,
    });
  }

  // 4. Consultar Imóvel pela Inscrição Imobiliária
  t0 = Date.now();
  const imovel = await fetchJson<ImovelInfo>(`${GUIAS_API}/imoveis?${imovelParams.toString()}`, {
    headers: authHeaders,
  });
  etapas.push({
    ordem: 4,
    titulo: 'Inscrição Imobiliária localizada',
    detalhe: `${imovel.inscricaoImobiliariaFormatada} · CIB ${imovel.cib}`,
    duracaoMs: Date.now() - t0,
  });

  // 5. Aba Seleção de lançamentos (/debitos)
  t0 = Date.now();
  const debParams = new URLSearchParams({
    idContribuinte: String(imovel.idContribuinte),
    inscricaoImobiliaria: imovel.inscricaoImobiliariaFormatada,
  });
  const rawDebitos = await fetchJson<RawDebito[]>(`${GUIAS_API}/debitos?${debParams.toString()}`, {
    headers: authHeaders,
  });

  const parcelasPorTributo = new Map<string, number>();
  for (const d of rawDebitos) {
    if (!d.possuiAcrescimo) continue;
    const key = (d.abreviatura ?? '').trim();
    parcelasPorTributo.set(key, (parcelasPorTributo.get(key) ?? 0) + 1);
  }

  const conveniosPorTipo = config.conveniosPorTipo ?? {};
  const todosLancamentos = rawDebitos
    .map((d) => mapDebito(d, conveniosPorTipo, parcelasPorTributo))
    .sort((a, b) => a.dataVencimento.localeCompare(b.dataVencimento));

  const cotasUnicas = todosLancamentos
    .filter((item) => item.tipo === 'COTA_UNICA')
    .sort((a, b) => {
      const dateCmp = a.dataVencimento.localeCompare(b.dataVencimento);
      if (dateCmp !== 0) return dateCmp;
      return (b.descontoPercentual ?? 0) - (a.descontoPercentual ?? 0);
    });

  etapas.push({
    ordem: 5,
    titulo: 'Seleção de lançamentos carregada',
    detalhe: `${rawDebitos.length} lançamento(s) analisados · ${cotasUnicas.length} cota(s) única(s)`,
    duracaoMs: Date.now() - t0,
  });

  // 6. Selecionar apenas a primeira Cota Única (menor vencimento / maior economia) de IPTU e de TCRS
  t0 = Date.now();
  const guiaIptu = cotasUnicas.find((item) => item.abreviatura.toUpperCase() === 'IPTU') ?? null;
  const guiaTcrs = cotasUnicas.find((item) => item.abreviatura.toUpperCase() === 'TCRS') ?? null;
  const valorTotal =
    Math.round(((guiaIptu?.valorFinal ?? 0) + (guiaTcrs?.valorFinal ?? 0)) * 100) / 100;

  const rawUnificada =
    config.botaoUnificada !== false
      ? conveniosPorTipo.UNIFICADA_IPTU ?? conveniosPorTipo.UNIFICADA_TCRS
      : undefined;
  const parsedUnificada = rawUnificada ? Number.parseInt(rawUnificada, 10) : Number.NaN;
  const unificadaConvenioId = Number.isNaN(parsedUnificada) ? null : parsedUnificada;

  etapas.push({
    ordem: 6,
    titulo: 'Filtro menor vencimento · IPTU + TCRS',
    detalhe: `IPTU: R$ ${(guiaIptu?.valorFinal ?? 0).toFixed(2)} | TCRS: R$ ${(guiaTcrs?.valorFinal ?? 0).toFixed(2)} | Total: R$ ${valorTotal.toFixed(2)}`,
    duracaoMs: Date.now() - t0,
  });

  return {
    inscricaoConsultada: imovel.inscricaoImobiliariaFormatada,
    solicitacaoId: solicitacao.solicitacaoId,
    sessionToken: solicitacao.token,
    servicoTitulo: servico.titulo,
    imovel,
    guiaIptu,
    guiaTcrs,
    unificadaConvenioId,
    valorTotal,
    todosLancamentos,
    etapas,
    consultadoEm: new Date().toISOString(),
  };
}

function extractExecucaoId(urlDocumento?: string | null): string | null {
  if (!urlDocumento) return null;
  const match = urlDocumento.match(
    /#\/([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})\//i,
  );
  return match ? match[1].toLowerCase() : null;
}

export async function emitirGuiaOficial(params: {
  token: string;
  debitoId: number;
  idConvenio: number;
  idContribuinte: number;
}): Promise<EmissaoGuiaResponse> {
  const authHeaders = baseHeaders(params.token);
  const query = new URLSearchParams({
    ids: String(params.debitoId),
    idConvenio: String(params.idConvenio),
    idContribuinte: String(params.idContribuinte),
  });

  const emitidas = await fetchJson<RawGuiaEmitida[]>(
    `${GUIAS_API}/guias/emitir?${query.toString()}`,
    {
      method: 'POST',
      headers: authHeaders,
    },
  );

  const primeira = emitidas[0] ?? null;
  let qrCodePix: string | null = null;

  if (primeira?.protocoloEmissao) {
    try {
      await new Promise((resolve) => setTimeout(resolve, 2200));
      const qrQuery = new URLSearchParams({
        protocolo: primeira.protocoloEmissao,
        tipoGuia: 'NORMAL',
        idContribuinte: String(params.idContribuinte),
      });
      const qr = await fetchJson<{ qrCode?: string }>(
        `${GUIAS_API}/guias/qrcode?${qrQuery.toString()}`,
        { headers: authHeaders },
      );
      qrCodePix = qr?.qrCode ?? null;
    } catch {
      qrCodePix = null;
    }
  }

  const execucaoId = extractExecucaoId(primeira?.urlDocumento);

  return {
    debitoId: params.debitoId,
    unificada: false,
    urlDocumento: primeira?.urlDocumento ?? null,
    execucaoId,
    pdfProxyUrl: execucaoId ? `/api/floripa-pdf/${execucaoId}` : null,
    protocoloEmissao: primeira?.protocoloEmissao ?? null,
    representacaoNumerica: primeira?.representacaoNumerica ?? null,
    valorDocumento: primeira?.valorDocumento ?? null,
    dataVencimento: primeira?.dataVencimento ?? null,
    qrCodePix,
  };
}

interface RawGuiaUnificadaEmitida {
  id?: string;
  protocoloExecucao?: string;
  urlDocumento?: string;
  representacaoNumerica?: string;
  valorDocumento?: number;
  dataVencimento?: string;
}

export async function emitirGuiaUnificadaOficial(params: {
  token: string;
  idsDebitos: number[];
  idConvenio: number;
  idContribuinte: number;
}): Promise<EmissaoGuiaResponse> {
  const authHeaders = baseHeaders(params.token);

  const emitida = await fetchJson<RawGuiaUnificadaEmitida>(
    `${GUIAS_API}/guias/emitir-guia-unificada`,
    {
      method: 'POST',
      headers: authHeaders,
      body: JSON.stringify({
        idConvenio: params.idConvenio,
        idContribuinte: params.idContribuinte,
        idsDebitos: params.idsDebitos,
        tipo: 'UNIFICADA',
      }),
    },
  );

  const execucaoId = extractExecucaoId(emitida.urlDocumento) ?? emitida.id ?? null;

  if (execucaoId) {
    for (let attempt = 0; attempt < 6; attempt++) {
      try {
        const status = await fetchJson<{ situacao?: string }>(
          `${GUIAS_API}/guias/execucao/${execucaoId}`,
          { headers: authHeaders },
        );
        if (status?.situacao === 'CONCLUIDA') break;
      } catch {
        // Ignore transient status poll issues
      }
      await new Promise((resolve) => setTimeout(resolve, 1000));
    }
  }

  let qrCodePix: string | null = null;
  if (emitida.protocoloExecucao) {
    try {
      const qrQuery = new URLSearchParams({
        protocolo: emitida.protocoloExecucao,
        tipoGuia: 'UNIFICADA',
        idContribuinte: String(params.idContribuinte),
      });
      const qr = await fetchJson<{ qrCode?: string }>(
        `${GUIAS_API}/guias/qrcode?${qrQuery.toString()}`,
        { headers: authHeaders },
      );
      qrCodePix = qr?.qrCode ?? null;
    } catch {
      qrCodePix = null;
    }
  }

  return {
    unificada: true,
    urlDocumento: emitida.urlDocumento ?? null,
    execucaoId,
    pdfProxyUrl: execucaoId ? `/api/floripa-pdf/${execucaoId}` : null,
    protocoloEmissao: emitida.protocoloExecucao ?? null,
    representacaoNumerica: emitida.representacaoNumerica ?? null,
    valorDocumento: emitida.valorDocumento ?? null,
    dataVencimento: emitida.dataVencimento ?? null,
    qrCodePix,
  };
}

export async function baixarFloripaPdfBuffer(execucaoId: string): Promise<Buffer> {
  if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(execucaoId)) {
    const err = new Error('Identificador de execução inválido para download de PDF.') as Error & {
      statusCode?: number;
    };
    err.statusCode = 400;
    throw err;
  }

  const downloadUrl = `https://plataforma-execucoes-v2.betha.cloud/v1/download/api/execucoes/${execucaoId.toLowerCase()}/resultado`;

  for (let attempt = 0; attempt < 10; attempt++) {
    const response = await fetch(downloadUrl, {
      signal: AbortSignal.timeout(15000),
    });
    const ct = response.headers.get('content-type') || '';
    if (response.ok && ct.toLowerCase().includes('pdf')) {
      const ab = await response.arrayBuffer();
      const buf = Buffer.from(ab);
      if (buf.subarray(0, 5).toString('ascii') === '%PDF-') {
        return buf;
      }
    }
    await new Promise((resolve) => setTimeout(resolve, 1200));
  }

  throw new Error('O arquivo PDF oficial da guia ainda está sendo processado no portal Betha.');
}
