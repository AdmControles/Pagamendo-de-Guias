import crypto from 'node:crypto';
import type {
  ConsultaMunicipioResponse,
  EmissaoMunicipioBoletoResponse,
  GuiaMunicipioItem,
} from '../src/types/tributos.ts';

function isProbablyCpfOrCnpj(identificador: string): boolean {
  const trimmed = identificador.trim();
  if (trimmed.includes('/')) return true;
  const digits = trimmed.replace(/\D/g, '');
  if (digits.length === 14) return true;
  if (digits.length === 11) {
    // Só trata 11 dígitos como CPF se tiver pontuação típica de CPF (000.000.000-00) e dígitos verificadores válidos
    if (!/^\d{3}\.\d{3}\.\d{3}-\d{2}$/.test(trimmed)) return false;
    if (/^(\d)\1{10}$/.test(digits)) return false;
    let sum = 0;
    for (let i = 0; i < 9; i++) sum += Number(digits[i]) * (10 - i);
    let mod = (sum * 10) % 11;
    if (mod === 10) mod = 0;
    if (mod !== Number(digits[9])) return false;
    sum = 0;
    for (let i = 0; i < 10; i++) sum += Number(digits[i]) * (11 - i);
    mod = (sum * 10) % 11;
    if (mod === 10) mod = 0;
    return mod === Number(digits[10]);
  }
  return false;
}

function extractHiddenFields(html: string): Record<string, string> {
  const fields: Record<string, string> = {};
  for (const match of html.matchAll(/<input[^>]*type=["']hidden["'][^>]*>/gi)) {
    const tag = match[0];
    const name = tag.match(/name=["']([^"']+)["']/i)?.[1];
    const value = tag.match(/value=["']([^"']*)["']/i)?.[1] ?? '';
    if (name) {
      fields[name] = decodeHtmlEntities(value);
    }
  }
  return fields;
}

function decodeHtmlEntities(input: string): string {
  return input
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&nbsp;/g, ' ')
    .replace(/&#(\d+);/g, (_m, code) => String.fromCharCode(Number.parseInt(code, 10)));
}

function htmlToPlainText(html: string): string {
  return decodeHtmlEntities(
    html
      .replace(/<script[\s\S]*?<\/script>/gi, ' ')
      .replace(/<style[\s\S]*?<\/style>/gi, ' ')
      .replace(/<[^>]+>/g, ' '),
  )
    .replace(/\s+/g, ' ')
    .trim();
}

function parseBRLNumber(raw: string | undefined): number {
  if (!raw) return 0;
  const cleaned = raw.replace(/R\$/gi, '').replace(/\s+/g, '').replace(/\./g, '').replace(',', '.');
  const num = Number.parseFloat(cleaned);
  return Number.isFinite(num) ? Math.round(num * 100) / 100 : 0;
}

function mergeCookies(existingCookie: string, res: Response): string {
  const jar = new Map<string, string>();
  for (const part of existingCookie.split(';')) {
    const trimmed = part.trim();
    if (!trimmed) continue;
    const eq = trimmed.indexOf('=');
    if (eq > 0) {
      jar.set(trimmed.slice(0, eq).trim(), trimmed.slice(eq + 1).trim());
    }
  }
  const setCookies =
    typeof res.headers.getSetCookie === 'function' ? res.headers.getSetCookie() : [];
  for (const cookieStr of setCookies) {
    const first = cookieStr.split(';')[0]?.trim() || '';
    const eq = first.indexOf('=');
    if (eq > 0) {
      jar.set(first.slice(0, eq).trim(), first.slice(eq + 1).trim());
    }
  }
  return Array.from(jar.entries())
    .map(([k, v]) => `${k}=${v}`)
    .join('; ');
}

async function fetchWithTimeout(
  url: string,
  init: RequestInit = {},
  timeoutMs = 15000,
): Promise<Response> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, {
      ...init,
      signal: controller.signal,
      headers: {
        'User-Agent':
          'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
        ...(init.headers || {}),
      },
    });
  } finally {
    clearTimeout(timer);
  }
}

export async function consultarDuqueDeCaxias(
  identificador: string,
): Promise<ConsultaMunicipioResponse> {
  const baseUrl =
    'https://www.tributosnet.com.br/duquedecaxias/portal/Modulos/EmissaoGuia.aspx?m=502';
  const r1 = await fetchWithTimeout(baseUrl);
  if (!r1.ok) {
    throw new Error(`Portal de Duque de Caxias retornou HTTP ${r1.status}.`);
  }
  let cookie = mergeCookies('', r1);
  const html1 = await r1.text();
  const hidden1 = extractHiddenFields(html1);

  const isCpfCnpj = isProbablyCpfOrCnpj(identificador);

  // Passo 2: selecionar filtro (C = Cód. Cadastro do Imóvel, P = CPF/CNPJ)
  const tipoFiltro = isCpfCnpj ? 'P' : 'C';
  const eventTarget = isCpfCnpj
    ? 'ctl00$ContentPlaceHolder_Principal$rbd_TIPO_FILTRO$1'
    : 'ctl00$ContentPlaceHolder_Principal$rbd_TIPO_FILTRO$0';

  const bodySelect = new URLSearchParams({
    ...hidden1,
    __EVENTTARGET: eventTarget,
    __EVENTARGUMENT: '',
    'ctl00$ContentPlaceHolder_Principal$ddl_tipo': '1',
    'ctl00$ContentPlaceHolder_Principal$rbd_TIPO_FILTRO': tipoFiltro,
  });

  const r2 = await fetchWithTimeout(baseUrl, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded',
      Cookie: cookie,
      Origin: 'https://www.tributosnet.com.br',
      Referer: baseUrl,
    },
    body: bodySelect,
  });
  cookie = mergeCookies(cookie, r2);
  const html2 = await r2.text();
  const hidden2 = extractHiddenFields(html2);

  // Passo 3: enviar identificador e avançar para Debitos.aspx
  const inputField = isCpfCnpj
    ? 'ctl00$ContentPlaceHolder_Principal$txt_CPF_CNPJ'
    : 'ctl00$ContentPlaceHolder_Principal$txt_COD_IMOVEL';

  const bodySubmit = new URLSearchParams({
    ...hidden2,
    'ctl00$ContentPlaceHolder_Principal$ddl_tipo': '1',
    'ctl00$ContentPlaceHolder_Principal$rbd_TIPO_FILTRO': tipoFiltro,
    [inputField]: identificador.trim(),
    'ctl00$ContentPlaceHolder_Principal$BtnContinuar': 'Avançar',
  });

  const r3 = await fetchWithTimeout(baseUrl, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded',
      Cookie: cookie,
      Origin: 'https://www.tributosnet.com.br',
      Referer: baseUrl,
    },
    body: bodySubmit,
  });
  const html3 = await r3.text();
  const plain = htmlToPlainText(html3);
  const chegouEmDebitos = r3.url.includes('Debitos.aspx');

  if (!chegouEmDebitos) {
    const portalMsg =
      plain.match(/(?:Nenhum|Imóvel não|Cadastro não|CPF\/CNPJ não|inválid)[^.]{0,160}/i)?.[0] ||
      'Portal não avançou para a aba de débitos com o código informado.';
    return {
      cityId: 'duque-de-caxias-rj',
      cityNomeUf: 'Duque de Caxias/RJ',
      portalUrl: baseUrl,
      sistema: 'TributosNet (ASP.NET)',
      identificadorConsultado: identificador.trim(),
      tipoIdentificador: isCpfCnpj ? 'CNPJ_CPF' : 'CADASTRO_IMOVEL',
      status: 'SEM_GUIAS',
      chegouNaAbaGuias: false,
      contribuinte: null,
      cadastroRetornado: null,
      endereco: null,
      valorDevidoTotal: 0,
      valorAPagar: 0,
      qtdGuias: 0,
      guias: [],
      mensagemPortal: portalMsg,
      consultadoEm: new Date().toISOString(),
    };
  }

  const contribuinteMatch = plain.match(
    /Contribuinte:\s*(.+?)\s*(?:C[oó]d\.?\s*Cadastro|Endere[cç]o|CPF|CNPJ|Inscri[cç][aã]o|Nenhum registro)/i,
  );
  const cadastroMatch = plain.match(
    /C[oó]d\.?\s*Cadastro:\s*([^\s]+)\s*(?:Endere[cç]o|Inscri|Nenhum registro|$)/i,
  );
  const enderecoMatch = plain.match(
    /Endere[cç]o:\s*(.+?)\s*(?:Agrupar|Nenhum registro|Exerc[ií]cio|Parcela|Tributo|$)/i,
  );

  const semRegistros = /Nenhum registro encontrado/i.test(plain);
  const guias: GuiaMunicipioItem[] = [];

  if (!semRegistros) {
    for (const rowMatch of html3.matchAll(/<tr[^>]*>([\s\S]*?)<\/tr>/gi)) {
      const cells = [...rowMatch[1].matchAll(/<td[^>]*>([\s\S]*?)<\/td>/gi)].map((m) =>
        htmlToPlainText(m[1]),
      );
      if (cells.length >= 4) {
        const moneyCell = cells.find((c) => /^\s*(?:R\$\s*)?\d{1,3}(?:\.\d{3})*,\d{2}\s*$/.test(c));
        const dateCell = cells.find((c) => /\d{2}\/\d{2}\/\d{4}/.test(c));
        if (moneyCell && !/Total/i.test(cells.join(' '))) {
          guias.push({
            tributo: cells.find((c) => /IPTU|TAXA|TSU|DAM/i.test(c)) || 'IPTU',
            parcela: cells.find((c) => /Única|Unica|^\d{1,2}(\/\d{1,2})?$/i.test(c)) || 'Guia',
            vencimento: dateCell || '—',
            valor: parseBRLNumber(moneyCell),
            situacao: 'Em aberto',
          });
        }
      }
    }
  }

  const valorTotal = Math.round(guias.reduce((acc, g) => acc + g.valor, 0) * 100) / 100;

  return {
    cityId: 'duque-de-caxias-rj',
    cityNomeUf: 'Duque de Caxias/RJ',
    portalUrl: baseUrl,
    sistema: 'TributosNet (Debitos.aspx)',
    identificadorConsultado: identificador.trim(),
    tipoIdentificador: isCpfCnpj ? 'CNPJ_CPF' : 'CADASTRO_IMOVEL',
    status: guias.length > 0 ? 'COM_GUIAS' : 'SEM_GUIAS',
    chegouNaAbaGuias: true,
    contribuinte: contribuinteMatch?.[1]?.trim() || null,
    cadastroRetornado: cadastroMatch?.[1]?.trim() || null,
    endereco: enderecoMatch?.[1]?.trim() || null,
    valorDevidoTotal: valorTotal,
    valorAPagar: valorTotal,
    qtdGuias: guias.length,
    guias,
    mensagemPortal:
      guias.length > 0
        ? `Acesso direto a Debitos.aspx concluído com ${guias.length} guia(s) em aberto.`
        : 'Acesso direto a Debitos.aspx concluído — "Nenhum registro encontrado" (sem guias em aberto).',
    consultadoEm: new Date().toISOString(),
  };
}

export async function consultarGaurama(
  cpfCnpj: string,
): Promise<ConsultaMunicipioResponse> {
  const url = 'https://sistema.gaurama.rs.gov.br:8181/sys530/publico/tributos/iptu_ctr.xhtml';
  const r1 = await fetchWithTimeout(url);
  if (!r1.ok) {
    throw new Error(`Portal de Gaurama retornou HTTP ${r1.status}.`);
  }
  let cookie = mergeCookies('', r1);
  const html1 = await r1.text();
  const vs1 = html1.match(/name="javax\.faces\.ViewState"[^>]*value="([^"]+)"/)?.[1] || '';
  const anoAtual = String(new Date().getFullYear());

  const headers = {
    'Content-Type': 'application/x-www-form-urlencoded',
    'Faces-Request': 'partial/ajax',
    Cookie: cookie,
    Origin: 'https://sistema.gaurama.rs.gov.br:8181',
    Referer: url,
  };

  // Passo 1: disparar valueChange do CPF/CNPJ no JSF
  const p1 = new URLSearchParams({
    'javax.faces.partial.ajax': 'true',
    'javax.faces.source': 'cpfCnpjCtr',
    'javax.faces.partial.execute': 'cpfCnpjCtr',
    'javax.faces.partial.render': 'form1 formMensagemValidacao',
    'javax.faces.behavior.event': 'valueChange',
    'javax.faces.partial.event': 'change',
    form1: 'form1',
    cpfCnpjCtr: cpfCnpj.trim(),
    anoCtr: anoAtual,
    'javax.faces.ViewState': vs1,
  });

  const r2 = await fetchWithTimeout(url, { method: 'POST', headers, body: p1 });
  cookie = mergeCookies(cookie, r2);
  const x2 = await r2.text();
  const vs2 =
    x2.match(/javax\.faces\.ViewState[^>]*><!\[CDATA\[([^\]]+)\]\]/)?.[1] || vs1;

  // Passo 2: disparar botão Pesquisar
  const p2 = new URLSearchParams({
    'javax.faces.partial.ajax': 'true',
    'javax.faces.source': 'btnPesquisar:btnPesquisar',
    'javax.faces.partial.execute': '@all',
    'javax.faces.partial.render': 'form1 formMensagemValidacao',
    'btnPesquisar:btnPesquisar': 'btnPesquisar:btnPesquisar',
    form1: 'form1',
    cpfCnpjCtr: cpfCnpj.trim(),
    anoCtr: anoAtual,
    'javax.faces.ViewState': vs2,
  });

  const r3 = await fetchWithTimeout(url, {
    method: 'POST',
    headers: { ...headers, Cookie: cookie },
    body: p2,
  });
  const x3 = await r3.text();
  const plain3 = htmlToPlainText(x3);

  const msgMatch =
    x3.match(/Nenhum[^"'<]+encontrado[^"'<]*/i)?.[0] ||
    plain3.match(/Nenhum[^.]+encontrado[^.]*/i)?.[0];

  const guias: GuiaMunicipioItem[] = [];
  if (!msgMatch) {
    for (const rowMatch of x3.matchAll(/<tr[^>]*role="row"[^>]*>([\s\S]*?)<\/tr>/gi)) {
      const cells = [...rowMatch[1].matchAll(/<td[^>]*>([\s\S]*?)<\/td>/gi)].map((m) =>
        htmlToPlainText(m[1]),
      );
      const moneyCell = cells.find((c) => /^\s*(?:R\$\s*)?\d{1,3}(?:\.\d{3})*,\d{2}\s*$/.test(c));
      if (moneyCell) {
        const dateCell = cells.find((c) => /\d{2}\/\d{2}\/\d{4}/.test(c)) || '—';
        guias.push({
          tributo: 'IPTU / DAM',
          parcela: cells[1] || 'Guia',
          vencimento: dateCell,
          valor: parseBRLNumber(moneyCell),
          situacao: 'Em aberto',
        });
      }
    }
  }

  const valorTotal = Math.round(guias.reduce((acc, g) => acc + g.valor, 0) * 100) / 100;

  return {
    cityId: 'gaurama-rs',
    cityNomeUf: 'Gaurama/RS',
    portalUrl: url,
    sistema: 'Sistema Público Gaurama (JSF)',
    identificadorConsultado: cpfCnpj.trim(),
    tipoIdentificador: 'CNPJ_CPF',
    status: guias.length > 0 ? 'COM_GUIAS' : 'SEM_GUIAS',
    chegouNaAbaGuias: true,
    contribuinte: null,
    cadastroRetornado: null,
    endereco: null,
    valorDevidoTotal: valorTotal,
    valorAPagar: valorTotal,
    qtdGuias: guias.length,
    guias,
    mensagemPortal: msgMatch
      ? decodeHtmlEntities(msgMatch.replace(/\\+\//g, '/').replace(/\\+-/g, '-').replace(/\\+\./g, '.'))
      : guias.length > 0
        ? `Localizados ${guias.length} DAM(s) em aberto em ${anoAtual}.`
        : `Consulta concluída na aba de DAMs em ${anoAtual} sem guias em aberto.`,
    consultadoEm: new Date().toISOString(),
  };
}

export async function consultarCampoGrande(
  identificador: string,
): Promise<ConsultaMunicipioResponse> {
  const entryUrl =
    'https://siatportal.campogrande.ms.gov.br/dsf_cgr_gtm/por/extratodebitoportalcon.do?evento=x&modoJanelaPlc=popup';
  const r1 = await fetchWithTimeout(entryUrl);
  if (!r1.ok) {
    throw new Error(`Portal de Campo Grande (SIAT) retornou HTTP ${r1.status}.`);
  }
  const cookie = mergeCookies('', r1);
  const html1 = await r1.text();
  const action =
    html1.match(/<form[^>]*action=["']([^"']+)["']/i)?.[1] ||
    '/dsf_cgr_gtm/por/extratodebitoportalcon.do';
  const hidden = extractHiddenFields(html1);
  const postUrl = new URL(action, 'https://siatportal.campogrande.ms.gov.br').toString();

  const isCpfCnpj = isProbablyCpfOrCnpj(identificador);

  const formParams = new URLSearchParams({
    ...hidden,
    cadastroTipoCadastroPortal: isCpfCnpj ? 'P' : 'IR',
    cadastroTipoCadastro: isCpfCnpj ? 'P' : 'IR',
    cadastroCodigoPesquisa: identificador.trim(),
    evento: 'F9-Pesquisar',
  });

  const r2 = await fetchWithTimeout(postUrl, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded',
      Cookie: cookie,
      Origin: 'https://siatportal.campogrande.ms.gov.br',
      Referer: entryUrl,
    },
    body: formParams,
  });
  if (!r2.ok) {
    throw new Error(`Consulta SIAT Campo Grande retornou HTTP ${r2.status}.`);
  }
  const html2 = await r2.text();
  const plain = htmlToPlainText(html2);

  // Extrair linha "Devidos <qtd> <emol> <hon> <lancado> <atualizado> <jrs> <total>"
  const devidosMatch = plain.match(
    /Devidos\s+(\d+)\s+([\d.,]+)\s+([\d.,]+)\s+([\d.,]+)\s+([\d.,]+)\s+([\d.,]+)\s+([\d.,]+)/i,
  );
  const aPagarMatch = plain.match(
    /A\s*Pagar\s+(\d+)\s+([\d.,]+)\s+([\d.,]+)\s+([\d.,]+)\s+([\d.,]+)\s+([\d.,]+)\s+([\d.,]+)/i,
  );

  const qtdDevidos = devidosMatch ? Number.parseInt(devidosMatch[1], 10) : 0;
  const totalDevido = devidosMatch ? parseBRLNumber(devidosMatch[7]) : 0;
  const qtdAPagar = aPagarMatch ? Number.parseInt(aPagarMatch[1], 10) : 0;
  const totalAPagar = aPagarMatch ? parseBRLNumber(aPagarMatch[7]) : 0;

  const avisoMatches = plain.match(
    /Os\s+c[oó]digos\s+dos\s+tributos\s+300\s+(?:a\s+vencer|vencidos)\s+n[aã]o\s+t[eê]m?\s+permiss[aã]o\s+de\s+consulta\/emiss[aã]o\s+de\s+guia/gi,
  );
  const avisoTributo300 = avisoMatches ? `${avisoMatches.join('. ')}.` : null;
  const nenhumDebito = /Nenhum\s+d[eé]bito\s+encontrado/i.test(plain);

  let status: ConsultaMunicipioResponse['status'] = 'SEM_GUIAS';
  let mensagemPortal = 'Nenhum débito encontrado no extrato do SIAT.';

  if (qtdDevidos > 0 && qtdAPagar === 0 && avisoTributo300) {
    status = 'BLOQUEIO_EMISSAO';
    mensagemPortal = `${avisoTributo300} Saldo identificado no extrato: ${qtdDevidos} guia(s) (${totalDevido.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}), porém bloqueado para emissão pública sem login.`;
  } else if (qtdAPagar > 0 || (qtdDevidos > 0 && !avisoTributo300)) {
    status = 'COM_GUIAS';
    mensagemPortal = `Extrato SIAT retornou ${qtdDevidos} guia(s) no total de ${totalDevido.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}.`;
  } else if (avisoTributo300 && !nenhumDebito) {
    status = 'BLOQUEIO_EMISSAO';
    mensagemPortal = avisoTributo300;
  }

  return {
    cityId: 'campo-grande-ms',
    cityNomeUf: 'Campo Grande/MS',
    portalUrl: entryUrl,
    sistema: 'SIAT Campo Grande (DSF)',
    identificadorConsultado: identificador.trim(),
    tipoIdentificador: isCpfCnpj ? 'CNPJ_CPF' : 'CADASTRO_IMOVEL',
    status,
    chegouNaAbaGuias: status !== 'BLOQUEIO_EMISSAO',
    contribuinte: null,
    cadastroRetornado: !isCpfCnpj ? identificador.trim() : null,
    endereco: null,
    valorDevidoTotal: totalDevido,
    valorAPagar: totalAPagar,
    qtdGuias: qtdDevidos,
    guias: [],
    mensagemPortal,
    consultadoEm: new Date().toISOString(),
  };
}

function round2(n: number): number {
  return Math.round(n * 100) / 100;
}

function formatIsoToBR(iso: string | undefined | null): string {
  if (!iso) return '—';
  const match = String(iso).match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (!match) return String(iso);
  return `${match[3]}/${match[2]}/${match[1]}`;
}

interface OxyCadastroItem {
  tipoCadastro?: number;
  cadastroGeral?: number;
  nome?: string;
  cnpjCpf?: string;
  endereco?: string;
  cidadeUf?: string;
}

interface OxyDebitoItem {
  idDebito?: number;
  cadastroGeral?: number;
  descricaoGuia?: string;
  exercicio?: number;
  guiaRecolhimento?: number;
  subDivida?: number;
  parcela?: number;
  nome?: string;
  valor?: number;
  valorPrincipal?: number;
  valorJuros?: number;
  valorMulta?: number;
  valorCorrecao?: number;
  valorDescontoPrincipal?: number;
  valorDescontoJuros?: number;
  valorDescontoMulta?: number;
  valorDescontoCorrecao?: number;
  descricaoSituacao?: string;
  vencimento?: string;
  vencido?: boolean;
}

async function consultarOxyElotech(params: {
  cityId: string;
  cityNomeUf: string;
  origin: string;
  portalUrl: string;
  identificador: string;
  identificadores?: string[];
}): Promise<ConsultaMunicipioResponse> {
  const { cityId, cityNomeUf, origin, portalUrl, identificador, identificadores } = params;
  const apiBase = `${origin}/tributos-api`;

  const rawList =
    identificadores && identificadores.length > 0
      ? identificadores
      : [identificador];

  const uniqueTargets = Array.from(
    new Set(
      rawList
        .map((v) => v.trim())
        .filter(Boolean),
    ),
  ).slice(0, 80);

  let cookie = '';
  let unlocksInSession = 0;

  async function ensureSession(forceNew = false): Promise<void> {
    if (!forceNew && cookie && unlocksInSession < 8) return;
    const sRes = await fetchWithTimeout(`${apiBase}/portal/sessao`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Origin: origin,
        Referer: portalUrl,
      },
      body: '{}',
    });
    if (!sRes.ok) {
      throw new Error(`Portal Oxy ${cityNomeUf} retornou HTTP ${sRes.status} ao abrir sessão.`);
    }
    cookie = mergeCookies('', sRes);
    unlocksInSession = 0;
  }

  const resolvedCadastros: OxyCadastroItem[] = [];
  const guias: GuiaMunicipioItem[] = [];
  const seenDebitos = new Set<string>();

  for (const target of uniqueTargets) {
    const isDoc = isProbablyCpfOrCnpj(target);
    const digits = target.replace(/\D/g, '');
    if (!digits) continue;

    await ensureSession();
    unlocksInSession += 1;

    const unlockBody = isDoc
      ? { tipoCadastro: 1, cpfCnpj: digits }
      : { tipoCadastro: 1, cadastroGeral: Number.parseInt(digits, 10) };

    const dRes = await fetchWithTimeout(`${apiBase}/portal/desbloqueio`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Cookie: cookie,
        Origin: origin,
        Referer: portalUrl,
      },
      body: JSON.stringify(unlockBody),
    });

    // Crítico no Oxy: substituir PORTAL_SESSAO pelo cookie retornado no desbloqueio
    cookie = mergeCookies(cookie, dRes);
    if (!dRes.ok) {
      continue;
    }

    const dJson = (await dRes.json()) as { cadastros?: OxyCadastroItem[] };
    const cadastros = Array.isArray(dJson.cadastros) ? dJson.cadastros : [];
    for (const cad of cadastros) {
      if (!cad.cadastroGeral) continue;
      resolvedCadastros.push(cad);

      const debUrls = [
        `${apiBase}/portal/cadastros/${cad.tipoCadastro ?? 1}/${cad.cadastroGeral}/debitos?vencidos=true`,
        `${apiBase}/portal/cadastros/${cad.tipoCadastro ?? 1}/${cad.cadastroGeral}/debitos?vencidos=false`,
      ];

      for (const debUrl of debUrls) {
        const debRes = await fetchWithTimeout(debUrl, {
          headers: {
            Accept: 'application/json',
            Cookie: cookie,
            Referer: portalUrl,
          },
        });
        if (!debRes.ok) continue;
        const debList = (await debRes.json()) as OxyDebitoItem[];
        if (!Array.isArray(debList)) continue;

        for (const d of debList) {
          const dedupKey = d.idDebito
            ? `id-${d.idDebito}`
            : `${cad.cadastroGeral}-${d.guiaRecolhimento}-${d.parcela}-${d.vencimento}`;
          if (seenDebitos.has(dedupKey)) continue;
          seenDebitos.add(dedupKey);

          const valorTotalItem = round2(Number(d.valor) || 0);
          if (valorTotalItem <= 0) continue;

          const tributoDesc = (d.descricaoGuia || 'Tributo Municipal').trim();
          const descontoTotal = round2(
            (Number(d.valorDescontoPrincipal) || 0) +
              (Number(d.valorDescontoJuros) || 0) +
              (Number(d.valorDescontoMulta) || 0) +
              (Number(d.valorDescontoCorrecao) || 0),
          );
          const jurosMulta = round2(
            (Number(d.valorJuros) || 0) +
              (Number(d.valorMulta) || 0) +
              (Number(d.valorCorrecao) || 0),
          );
          const valorLancado = round2(
            Number(d.valorPrincipal) || Math.max(0, valorTotalItem - jurosMulta) || valorTotalItem,
          );

          guias.push({
            idDebito: d.idDebito,
            podeEmitirBoleto: Boolean(d.idDebito || d.guiaRecolhimento),
            tributo: tributoDesc,
            categoria: /\biptu\b/i.test(tributoDesc) ? 'IPTU' : 'Taxas',
            descricao: d.guiaRecolhimento
              ? `${tributoDesc} (Guia ${d.guiaRecolhimento}${d.subDivida ? ` · Sub-${d.subDivida}` : ''})`
              : tributoDesc,
            parcela:
              d.parcela && d.parcela > 0
                ? `Parcela ${d.parcela}`
                : `Única${d.subDivida ? ` (Sub-${d.subDivida})` : ''}`,
            vencimento: formatIsoToBR(d.vencimento),
            vencimentoIso: d.vencimento || undefined,
            valor: valorTotalItem,
            valorLancado,
            valorDesconto: descontoTotal,
            valorMulta: round2(Number(d.valorMulta) || 0),
            valorJuros: round2(Number(d.valorJuros) || 0),
            valorCorrecao: round2(Number(d.valorCorrecao) || 0),
            jurosMultaCorrecao: jurosMulta,
            situacao: d.descricaoSituacao || (d.vencido ? 'Vencida' : 'Em aberto'),
            cadastro: String(cad.cadastroGeral),
            contribuinte: (cad.nome || d.nome || '').trim() || undefined,
            cpfCnpj: cad.cnpjCpf || undefined,
            endereco: cad.endereco || undefined,
            exercicio: d.exercicio || undefined,
            guiaRecolhimento: d.guiaRecolhimento ? String(d.guiaRecolhimento) : undefined,
          });
        }
      }
    }
  }

  const arrived = resolvedCadastros.length > 0;
  const totalValor = round2(guias.reduce((acc, g) => acc + g.valor, 0));
  const contributorsFromGuides = Array.from(
    new Set(guias.map((g) => g.contribuinte).filter((v): v is string => Boolean(v))),
  );
  const contributorsFromCadastros = Array.from(
    new Set(resolvedCadastros.map((c) => c.nome?.trim()).filter((v): v is string => Boolean(v))),
  );
  const contribuinteResumo =
    contributorsFromGuides.length > 0
      ? contributorsFromGuides.join(' · ')
      : contributorsFromCadastros[0] || null;

  const cadastrosRetornados = Array.from(
    new Set(
      (guias.length > 0
        ? guias.map((g) => g.cadastro).filter((v): v is string => Boolean(v))
        : resolvedCadastros.map((c) => String(c.cadastroGeral))
      ),
    ),
  );

  let mensagemPortal: string;
  if (!arrived) {
    mensagemPortal = `Cadastro "${identificador.trim()}" não localizado no módulo Imobiliário Urbano do portal Oxy (${cityNomeUf}).`;
  } else if (guias.length > 0) {
    mensagemPortal = `${resolvedCadastros.length} cadastro(s) verificado(s) ao vivo na aba de débitos Oxy — ${guias.length} guia(s) em aberto totalizando ${totalValor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}.`;
  } else {
    mensagemPortal = `Acesso direto ao vivo na aba de débitos Oxy (${resolvedCadastros.length} cadastro(s) verificado(s)) — nenhuma guia em aberto encontrada.`;
  }

  return {
    cityId,
    cityNomeUf,
    portalUrl,
    sistema: 'Elotech Oxy (Tributos API)',
    identificadorConsultado:
      uniqueTargets.length > 1
        ? `${uniqueTargets.length} cadastros (${uniqueTargets.slice(0, 3).join(', ')}...)`
        : identificador.trim(),
    tipoIdentificador: isProbablyCpfOrCnpj(identificador) ? 'CNPJ_CPF' : 'CADASTRO_IMOVEL',
    status: guias.length > 0 ? 'COM_GUIAS' : 'SEM_GUIAS',
    chegouNaAbaGuias: arrived,
    contribuinte: contribuinteResumo,
    cadastroRetornado: cadastrosRetornados.join(', ') || null,
    endereco: resolvedCadastros[0]?.endereco || null,
    valorDevidoTotal: totalValor,
    valorAPagar: totalValor,
    qtdGuias: guias.length,
    guias,
    mensagemPortal,
    consultadoEm: new Date().toISOString(),
  };
}

export async function consultarParanagua(
  identificador: string,
  identificadores?: string[],
): Promise<ConsultaMunicipioResponse> {
  return consultarOxyElotech({
    cityId: 'paranagua-pr',
    cityNomeUf: 'Paranaguá/PR',
    origin: 'https://paranagua.oxy.elotech.com.br',
    portalUrl: 'https://paranagua.oxy.elotech.com.br/portal-contribuinte/consulta-debitos',
    identificador,
    identificadores,
  });
}

export async function consultarMedianeira(
  identificador: string,
  identificadores?: string[],
): Promise<ConsultaMunicipioResponse> {
  return consultarOxyElotech({
    cityId: 'medianeira-pr',
    cityNomeUf: 'Medianeira/PR',
    origin: 'https://medianeira.oxy.elotech.com.br',
    portalUrl: 'https://medianeira.oxy.elotech.com.br/portal-contribuinte/consulta-debitos',
    identificador,
    identificadores,
  });
}

const OXY_PORTALS: Record<string, { origin: string; hostname: string; portalUrl: string; nomeUf: string }> = {
  'paranagua-pr': {
    origin: 'https://paranagua.oxy.elotech.com.br',
    hostname: 'paranagua.oxy.elotech.com.br',
    portalUrl: 'https://paranagua.oxy.elotech.com.br/portal-contribuinte/consulta-debitos',
    nomeUf: 'Paranaguá/PR',
  },
  'medianeira-pr': {
    origin: 'https://medianeira.oxy.elotech.com.br',
    hostname: 'medianeira.oxy.elotech.com.br',
    portalUrl: 'https://medianeira.oxy.elotech.com.br/portal-contribuinte/consulta-debitos',
    nomeUf: 'Medianeira/PR',
  },
};

export async function emitirBoletoOxy(params: {
  cityId: string;
  cadastro: string;
  idDebito?: number;
  guiaRecolhimento?: string;
}): Promise<EmissaoMunicipioBoletoResponse> {
  const portal = OXY_PORTALS[params.cityId];
  if (!portal) {
    const err = new Error('Emissão de boleto PDF não configurada para este município.') as Error & {
      statusCode?: number;
    };
    err.statusCode = 400;
    throw err;
  }

  const cadastroDigits = params.cadastro.replace(/\D/g, '');
  const cadastroNum = Number.parseInt(cadastroDigits, 10);
  if (!cadastroDigits || Number.isNaN(cadastroNum) || cadastroNum <= 0) {
    const err = new Error('Cadastro imobiliário inválido para emissão de boleto.') as Error & {
      statusCode?: number;
    };
    err.statusCode = 400;
    throw err;
  }

  const apiBase = `${portal.origin}/tributos-api`;
  const sRes = await fetchWithTimeout(`${apiBase}/portal/sessao`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Origin: portal.origin,
      Referer: portal.portalUrl,
    },
    body: '{}',
  });
  if (!sRes.ok) {
    throw new Error(`Portal Oxy ${portal.nomeUf} retornou HTTP ${sRes.status} ao abrir sessão.`);
  }
  let cookie = mergeCookies('', sRes);

  const dRes = await fetchWithTimeout(`${apiBase}/portal/desbloqueio`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Cookie: cookie,
      Origin: portal.origin,
      Referer: portal.portalUrl,
    },
    body: JSON.stringify({ tipoCadastro: 1, cadastroGeral: cadastroNum }),
  });
  cookie = mergeCookies(cookie, dRes);
  if (!dRes.ok) {
    throw new Error(`Não foi possível desbloquear o cadastro ${cadastroNum} em ${portal.nomeUf}.`);
  }

  const dJson = (await dRes.json()) as { cadastros?: OxyCadastroItem[] };
  const cad = (dJson.cadastros ?? []).find((c) => c.cadastroGeral === cadastroNum) ?? dJson.cadastros?.[0];
  const tipoCadastro = cad?.tipoCadastro ?? 1;

  const rawDebitos: OxyDebitoItem[] = [];
  for (const vencidos of ['true', 'false']) {
    const debRes = await fetchWithTimeout(
      `${apiBase}/portal/cadastros/${tipoCadastro}/${cadastroNum}/debitos?vencidos=${vencidos}`,
      {
        headers: {
          Accept: 'application/json',
          Cookie: cookie,
          Referer: portal.portalUrl,
        },
      },
    );
    if (!debRes.ok) continue;
    const list = (await debRes.json()) as OxyDebitoItem[];
    if (Array.isArray(list)) {
      rawDebitos.push(...list);
    }
  }

  let matched = rawDebitos.find((d) => {
    if (params.idDebito && d.idDebito === params.idDebito) return true;
    if (params.guiaRecolhimento && String(d.guiaRecolhimento ?? '') === params.guiaRecolhimento) {
      return true;
    }
    return false;
  });

  if (!matched && !params.idDebito && !params.guiaRecolhimento) {
    matched = rawDebitos[0];
  }

  if (!matched) {
    throw new Error(`Débito não localizado no cadastro ${cadastroNum} de ${portal.nomeUf}.`);
  }

  const bolRes = await fetchWithTimeout(
    `${apiBase}/portal/cadastros/${tipoCadastro}/${cadastroNum}/boletos`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
        Cookie: cookie,
        Origin: portal.origin,
        Referer: portal.portalUrl,
      },
      body: JSON.stringify({ debitos: [matched] }),
    },
  );
  if (!bolRes.ok) {
    throw new Error(`Falha HTTP ${bolRes.status} ao gerar boleto oficial em ${portal.nomeUf}.`);
  }

  const bolJson = (await bolRes.json()) as {
    urlImpressao?: string;
    linhaDigitavel?: string;
    textoQrCode?: string;
    valorAPagar?: number;
  };

  let resolvedUrl: string | null = null;
  if (bolJson.urlImpressao) {
    const parsed = new URL(bolJson.urlImpressao, portal.origin);
    if (
      parsed.protocol === 'https:' &&
      parsed.hostname === portal.hostname &&
      parsed.port === '' &&
      parsed.pathname.startsWith('/tributos-api/')
    ) {
      resolvedUrl = `${portal.origin}${parsed.pathname}${parsed.search}`;
    }
  }

  return {
    cityId: params.cityId,
    cadastro: String(cadastroNum),
    idDebito: matched.idDebito ?? params.idDebito,
    urlImpressao: resolvedUrl,
    pdfProxyUrl: resolvedUrl
      ? `/api/oxy-pdf?cityId=${encodeURIComponent(params.cityId)}&url=${encodeURIComponent(resolvedUrl)}`
      : null,
    linhaDigitavel: bolJson.linhaDigitavel ?? null,
    qrCodePix: bolJson.textoQrCode ?? null,
    valorAPagar: typeof bolJson.valorAPagar === 'number' ? round2(bolJson.valorAPagar) : null,
  };
}

export async function baixarOxyPdfBuffer(cityId: string, rawUrl: string): Promise<Buffer> {
  const portal = OXY_PORTALS[cityId];
  if (!portal) {
    const err = new Error('Município não autorizado para download direto de PDF.') as Error & {
      statusCode?: number;
    };
    err.statusCode = 400;
    throw err;
  }

  let parsed: URL;
  try {
    parsed = new URL(rawUrl);
  } catch {
    const err = new Error('URL de boleto inválida.') as Error & { statusCode?: number };
    err.statusCode = 400;
    throw err;
  }

  if (
    parsed.protocol !== 'https:' ||
    parsed.hostname !== portal.hostname ||
    parsed.port !== '' ||
    parsed.username !== '' ||
    parsed.password !== '' ||
    !parsed.pathname.startsWith('/tributos-api/')
  ) {
    const err = new Error('Origem de impressão não permitida para este município.') as Error & {
      statusCode?: number;
    };
    err.statusCode = 403;
    throw err;
  }

  const safeUrl = `${portal.origin}${parsed.pathname}${parsed.search}`;
  const response = await fetchWithTimeout(safeUrl, {
    headers: {
      Accept: 'application/pdf,*/*',
      Referer: portal.portalUrl,
    },
  });

  if (!response.ok) {
    throw new Error(`Falha HTTP ${response.status} ao baixar PDF do boleto.`);
  }

  const ab = await response.arrayBuffer();
  const buf = Buffer.from(ab);
  if (buf.subarray(0, 5).toString('ascii') !== '%PDF-') {
    throw new Error('O portal municipal não retornou um arquivo PDF válido.');
  }
  return buf;
}

const FIORILLI_SIA_SECRET = 'ZmlvcmlsbGktc29mdHdhcmUtbHRkYQ==';

interface FiorilliCadastroItem {
  codigo?: string;
  cod_cad?: string;
  cnpj_cnt?: string;
  nome_cnt?: string;
  endereco?: string;
}

interface FiorilliParcelaItem {
  cod_div?: string;
  parcela_par?: string | number;
  unica_par?: string;
  datavenci_par?: string;
  valor?: number | string;
  correcao?: number | string;
  multa?: number | string;
  juros?: number | string;
  desconto?: number | string;
  saldo?: number | string;
  descricao_rep?: string;
  ano_div?: number | string;
}

interface FiorilliDividaItem {
  cod_div?: string;
  ano_div?: number | string;
  descricao_rep?: string;
  descricao?: string;
  datavenci_par?: string;
  valor?: number | string;
  saldo?: number | string;
  parcelas?: FiorilliParcelaItem[];
}

async function runWithConcurrency<T>(
  items: T[],
  limit: number,
  worker: (item: T) => Promise<void>,
): Promise<void> {
  let cursor = 0;
  const runners = Array.from({ length: Math.min(limit, items.length) }, async () => {
    while (cursor < items.length) {
      const idx = cursor++;
      await worker(items[idx]);
    }
  });
  await Promise.all(runners);
}

async function consultarFiorilliApiPortal(params: {
  cityId: string;
  cityNomeUf: string;
  baseUrl: string;
  portalUrl: string;
  identificador: string;
  identificadores?: string[];
}): Promise<ConsultaMunicipioResponse> {
  const { cityId, cityNomeUf, baseUrl, portalUrl, identificador, identificadores } = params;
  const apiBase = `${baseUrl}/server/api/sia/portal/servicos`;

  const tsRes = await fetchWithTimeout(`${baseUrl}/server/api/auth/timestamp`, {
    headers: { Accept: 'application/json' },
  });
  if (!tsRes.ok) {
    throw new Error(`Portal Fiorilli SIA (${cityNomeUf}) retornou HTTP ${tsRes.status} ao obter timestamp.`);
  }
  const tsJson = (await tsRes.json()) as { unix?: number | string };
  const unix = String(tsJson.unix ?? Math.floor(Date.now() / 1000));
  const token = crypto
    .createHmac('sha256', Buffer.from(FIORILLI_SIA_SECRET, 'utf8'))
    .update(`cG9ydGFsLXNlcnZpY29z:${unix}`)
    .digest('hex');

  const apiHeaders = {
    Accept: 'application/json',
    'x-srv-route': 'carne',
    'x-portal-servicos-token': token,
    'x-timestamp': unix,
  };

  const rawTargets =
    identificadores && identificadores.length > 0 ? identificadores : [identificador];
  const uniqueTargets = Array.from(
    new Set(rawTargets.map((v) => v.trim()).filter(Boolean)),
  ).slice(0, 80);

  const resolvedMap = new Map<string, FiorilliCadastroItem>();

  await runWithConcurrency(uniqueTargets, 6, async (target) => {
    const isDoc = isProbablyCpfOrCnpj(target);
    const digits = target.replace(/\D/g, '');
    if (!digits) return;

    const lookupUrl = isDoc
      ? `${apiBase}/principal/contribuintes/${digits}/cadastros`
      : `${apiBase}/principal/cadastros?modulo=1&cadastro=${digits.padStart(9, '0')}`;

    const res = await fetchWithTimeout(lookupUrl, { headers: apiHeaders });
    if (!res.ok) return;
    const payload = (await res.json()) as
      | FiorilliCadastroItem[]
      | { data?: FiorilliCadastroItem[]; cadastros?: FiorilliCadastroItem[] };

    const list = Array.isArray(payload)
      ? payload
      : Array.isArray(payload.data)
        ? payload.data
        : Array.isArray(payload.cadastros)
          ? payload.cadastros
          : [];

    for (const item of list) {
      if (item.codigo) {
        resolvedMap.set(String(item.codigo), item);
      }
    }
  });

  const resolvedList = Array.from(resolvedMap.values());
  const guias: GuiaMunicipioItem[] = [];

  await runWithConcurrency(resolvedList, 6, async (cad) => {
    const divUrl = `${apiBase}/financeiro/lancamentos/dividas?fields=div.cod_ipt_div,eq,${encodeURIComponent(String(cad.codigo))}&mostrarcotaunica=S`;
    const divRes = await fetchWithTimeout(divUrl, { headers: apiHeaders });
    if (!divRes.ok) return;
    const divPayload = (await divRes.json()) as
      | FiorilliDividaItem[]
      | { data?: FiorilliDividaItem[] };
    const divList = Array.isArray(divPayload)
      ? divPayload
      : Array.isArray(divPayload.data)
        ? divPayload.data
        : [];

    for (const div of divList) {
      const parcelas = Array.isArray(div.parcelas) && div.parcelas.length > 0
        ? div.parcelas
        : [
            {
              cod_div: div.cod_div,
              ano_div: div.ano_div,
              descricao_rep: div.descricao_rep || div.descricao,
              datavenci_par: div.datavenci_par,
              valor: div.valor,
              saldo: div.saldo,
            },
          ];

      for (const p of parcelas) {
        const val = round2(Number(p.saldo ?? p.valor) || 0);
        if (val <= 0) continue;
        const desc = (p.descricao_rep || div.descricao_rep || div.descricao || 'IPTU / Carnê').trim();
        const isUnica = String(p.unica_par || '').toUpperCase() === 'S';
        const parcLabel = isUnica
          ? 'Cota Única'
          : p.parcela_par !== undefined && p.parcela_par !== null
            ? `Parcela ${p.parcela_par}`
            : 'Guia';
        const jurosMulta = round2(
          (Number(p.correcao) || 0) + (Number(p.multa) || 0) + (Number(p.juros) || 0),
        );
        const desconto = round2(Number(p.desconto) || 0);

        guias.push({
          tributo: desc,
          categoria: /\biptu\b/i.test(desc) ? 'IPTU' : 'Taxas',
          descricao: desc,
          parcela: parcLabel,
          vencimento: p.datavenci_par
            ? /\d{4}-\d{2}-\d{2}/.test(p.datavenci_par)
              ? formatIsoToBR(p.datavenci_par)
              : p.datavenci_par
            : '—',
          vencimentoIso: p.datavenci_par && /\d{4}-\d{2}-\d{2}/.test(p.datavenci_par)
            ? p.datavenci_par.slice(0, 10)
            : undefined,
          valor: val,
          valorLancado: round2(Number(p.valor) || val),
          valorDesconto: desconto,
          valorMulta: round2(Number(p.multa) || 0),
          valorJuros: round2(Number(p.juros) || 0),
          valorCorrecao: round2(Number(p.correcao) || 0),
          jurosMultaCorrecao: jurosMulta,
          situacao: 'Em aberto',
          cadastro: cad.cod_cad || String(cad.codigo),
          contribuinte: cad.nome_cnt || undefined,
          cpfCnpj: cad.cnpj_cnt || undefined,
          endereco: cad.endereco || undefined,
          exercicio: Number(p.ano_div ?? div.ano_div) || undefined,
        });
      }
    }
  });

  const arrived = resolvedList.length > 0;
  const totalValor = round2(guias.reduce((acc, g) => acc + g.valor, 0));
  const contributors = Array.from(
    new Set(resolvedList.map((c) => c.nome_cnt?.trim()).filter((v): v is string => Boolean(v))),
  );

  return {
    cityId,
    cityNomeUf,
    portalUrl,
    sistema: 'Fiorilli Portal de Serviços (SIA API)',
    identificadorConsultado:
      uniqueTargets.length > 1
        ? `${uniqueTargets.length} cadastros verificados`
        : identificador.trim(),
    tipoIdentificador: isProbablyCpfOrCnpj(identificador) ? 'CNPJ_CPF' : 'CADASTRO_IMOVEL',
    status: guias.length > 0 ? 'COM_GUIAS' : 'SEM_GUIAS',
    chegouNaAbaGuias: arrived,
    contribuinte: contributors[0] || null,
    cadastroRetornado: resolvedList[0]?.cod_cad || resolvedList[0]?.codigo || null,
    endereco: resolvedList[0]?.endereco || null,
    valorDevidoTotal: totalValor,
    valorAPagar: totalValor,
    qtdGuias: guias.length,
    guias,
    mensagemPortal: !arrived
      ? `Cadastro "${identificador.trim()}" não localizado no portal SIA de ${cityNomeUf}.`
      : guias.length > 0
        ? `${resolvedList.length} cadastro(s) verificado(s) ao vivo no portal SIA — ${guias.length} guia(s) em aberto.`
        : `Acesso direto ao vivo ao módulo de carnês/dívidas (${resolvedList.length} cadastro(s) verificado(s)) — sem guias em aberto.`,
    consultadoEm: new Date().toISOString(),
  };
}

export async function consultarSerafinaCorrea(
  identificador: string,
  identificadores?: string[],
): Promise<ConsultaMunicipioResponse> {
  return consultarFiorilliApiPortal({
    cityId: 'serafina-correa-rs',
    cityNomeUf: 'Serafina Corrêa/RS',
    baseUrl: 'https://serafinacorrea.portalservicos.app.br',
    portalUrl: 'https://serafinacorrea.portalservicos.app.br/carne?menu=5',
    identificador,
    identificadores,
  });
}

export async function consultarMirassolDOeste(
  identificador: string,
  identificadores?: string[],
): Promise<ConsultaMunicipioResponse> {
  return consultarFiorilliApiPortal({
    cityId: 'mirassol-d-oeste-mt',
    cityNomeUf: "Mirassol d'Oeste/MT",
    baseUrl: 'https://mirassoldoeste.portalservicos.app.br:2053',
    portalUrl: 'https://mirassoldoeste.portalservicos.app.br:2053/carne?menu=6',
    identificador,
    identificadores,
  });
}

export async function consultarMariopolis(
  identificador: string,
): Promise<ConsultaMunicipioResponse> {
  const indexUrl = 'https://webapp1-mariopolis.cidade360.cloud/iptu/index.php';
  const buscaUrl = 'https://webapp1-mariopolis.cidade360.cloud/iptu/busca.php';

  const r1 = await fetchWithTimeout(indexUrl);
  if (!r1.ok) {
    throw new Error(`Portal Pronim de Mariópolis retornou HTTP ${r1.status}.`);
  }
  const cookie = mergeCookies('', r1);
  const html1 = await r1.text();
  const csrf =
    html1.match(/id=["']csrf_token["'][^>]*value=["']([^"']+)["']/i)?.[1] ||
    html1.match(/name=["']csrf_token["'][^>]*value=["']([^"']+)["']/i)?.[1] ||
    '';

  const isDoc = isProbablyCpfOrCnpj(identificador);
  const trimmed = identificador.trim();
  const anoAtual = String(new Date().getFullYear());

  const formBody = new URLSearchParams({
    cpfaux: trimmed,
    tipo_filtro: isDoc ? '1' : '1001',
    cadastro: isDoc ? '' : '0',
    ano_debito: anoAtual,
    searchValue: trimmed,
    csrf_token: csrf,
  });

  const r2 = await fetchWithTimeout(buscaUrl, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8',
      Cookie: cookie,
      Origin: 'https://webapp1-mariopolis.cidade360.cloud',
      Referer: indexUrl,
    },
    body: formBody,
  });
  if (!r2.ok) {
    throw new Error(`Consulta Pronim de Mariópolis retornou HTTP ${r2.status}.`);
  }

  const html2 = await r2.text();
  const plain = htmlToPlainText(html2);

  const notFound = /Cadastro\s+n[ãa]o\s+encontrado|Nenhum\s+registro|n[ãa]o\s+localizado/i.test(plain);
  const noParcelas = /N[ãa]o\s+existem\s+parcela\(s\)/i.test(plain);
  const headerMatch = plain.match(
    /Cadastro\s+Imobili[áa]rio:\s*(\d+)\s*[–-]\s*(.+?)(?:\s+(?:RUA|AV|AVENIDA|ROD|ESTRADA|TRAV|PRACA|PRAÇA|S\/N|N[ãa]o existem))/i,
  );
  const cadMatch = plain.match(/Cadastro\s+Imobili[áa]rio:\s*(\d+)/i);

  const guias: GuiaMunicipioItem[] = [];
  if (!notFound && !noParcelas) {
    for (const rowMatch of html2.matchAll(/<tr[^>]*>([\s\S]*?)<\/tr>/gi)) {
      const cells = [...rowMatch[1].matchAll(/<td[^>]*>([\s\S]*?)<\/td>/gi)].map((m) =>
        htmlToPlainText(m[1]),
      );
      const moneyCell = cells.find((c) => /^\s*(?:R\$\s*)?\d{1,3}(?:\.\d{3})*,\d{2}\s*$/.test(c));
      if (moneyCell && !/Total/i.test(cells.join(' '))) {
        const dateCell = cells.find((c) => /\d{2}\/\d{2}\/\d{4}/.test(c)) || '—';
        guias.push({
          tributo: 'IPTU / Parcela',
          categoria: 'IPTU',
          parcela: cells.find((c) => /Única|Unica|^\d{1,2}(\/\d{1,2})?$/i.test(c)) || cells[0] || 'Guia',
          vencimento: dateCell,
          valor: parseBRLNumber(moneyCell),
          situacao: 'Em aberto',
          cadastro: cadMatch?.[1] || trimmed,
          contribuinte: headerMatch?.[2]?.trim() || undefined,
        });
      }
    }
  }

  const arrived = !notFound && (Boolean(cadMatch) || noParcelas || guias.length > 0);
  const valorTotal = round2(guias.reduce((acc, g) => acc + g.valor, 0));

  return {
    cityId: 'mariopolis-pr',
    cityNomeUf: 'Mariópolis/PR',
    portalUrl: indexUrl,
    sistema: 'Pronim IPTU (Cidade360)',
    identificadorConsultado: trimmed,
    tipoIdentificador: isDoc ? 'CNPJ_CPF' : 'CADASTRO_IMOVEL',
    status: guias.length > 0 ? 'COM_GUIAS' : 'SEM_GUIAS',
    chegouNaAbaGuias: arrived,
    contribuinte: headerMatch?.[2]?.trim() || null,
    cadastroRetornado: cadMatch?.[1] || null,
    endereco: null,
    valorDevidoTotal: valorTotal,
    valorAPagar: valorTotal,
    qtdGuias: guias.length,
    guias,
    mensagemPortal: !arrived
      ? `Cadastro "${trimmed}" não localizado no portal Pronim de Mariópolis.`
      : guias.length > 0
        ? `Acesso direto ao Pronim concluído com ${guias.length} guia(s) em aberto.`
        : `Acesso direto ao Pronim concluído — "Não existem parcela(s) do ano a serem impressa(s)."`,
    consultadoEm: new Date().toISOString(),
  };
}

export async function consultarNazarePaulista(
  identificador: string,
): Promise<ConsultaMunicipioResponse> {
  const baseOrigin = 'http://spnazarepaulista.dcfiorilli.com.br:8080';
  const base = `${baseOrigin}/servicosweb`;
  const imovelUrl = `${base}/imovel.jsf`;
  const trimmed = identificador.trim();

  const r1 = await fetchWithTimeout(imovelUrl);
  if (!r1.ok) {
    throw new Error(`Portal Fiorilli ServiçosWeb de Nazaré Paulista retornou HTTP ${r1.status}.`);
  }
  let cookie = mergeCookies('', r1);
  const html1 = await r1.text();
  const vs1 = html1.match(/name="javax\.faces\.ViewState"[^>]*value="([^"]+)"/)?.[1] || '';

  const ajaxHeaders = {
    'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8',
    'Faces-Request': 'partial/ajax',
    'X-Requested-With': 'XMLHttpRequest',
    Origin: baseOrigin,
    Referer: imovelUrl,
  };

  // Passo 1: validar número do cadastro imobiliário via AJAX PrimeFaces
  const pValidate = new URLSearchParams({
    'javax.faces.partial.ajax': 'true',
    'javax.faces.source': 'compInformarImovel:formNumero:btnValidar',
    'javax.faces.partial.execute':
      'compInformarImovel:formNumero:itIdentText compInformarImovel:formNumero:btnValidar',
    'javax.faces.partial.render': 'compInformarImovel:formNumero',
    'compInformarImovel:formNumero:btnValidar': 'compInformarImovel:formNumero:btnValidar',
    'compInformarImovel:formNumero': 'compInformarImovel:formNumero',
    'compInformarImovel:formNumero:itIdentText': trimmed,
    'javax.faces.ViewState': vs1,
  });

  const r2 = await fetchWithTimeout(imovelUrl, {
    method: 'POST',
    headers: { ...ajaxHeaders, Cookie: cookie },
    body: pValidate,
  });
  cookie = mergeCookies(cookie, r2);
  const x2 = await r2.text();
  const vs2 =
    x2.match(/javax\.faces\.ViewState[^>]*><!\[CDATA\[([^\]]+)\]\]/)?.[1] || vs1;
  const validOk = /"validacaoOK"\s*:\s*true/.test(x2);

  if (!validOk) {
    const plainErr = htmlToPlainText(x2);
    return {
      cityId: 'nazare-paulista-sp',
      cityNomeUf: 'Nazaré Paulista/SP',
      portalUrl: imovelUrl,
      sistema: 'Fiorilli ServiçosWeb (JSF)',
      identificadorConsultado: trimmed,
      tipoIdentificador: isProbablyCpfOrCnpj(trimmed) ? 'CNPJ_CPF' : 'CADASTRO_IMOVEL',
      status: 'SEM_GUIAS',
      chegouNaAbaGuias: false,
      contribuinte: null,
      cadastroRetornado: null,
      endereco: null,
      valorDevidoTotal: 0,
      valorAPagar: 0,
      qtdGuias: 0,
      guias: [],
      mensagemPortal:
        plainErr.match(/(?:não encontrado|inválid|obrigatório|não localizado)[^.<]{0,140}/i)?.[0] ||
        `Cadastro "${trimmed}" não validado no portal de Nazaré Paulista.`,
      consultadoEm: new Date().toISOString(),
    };
  }

  // Passo 2: redirecionar para formImobiliario.jsf
  const pRedirect = new URLSearchParams({
    'compInformarImovel:formNumero': 'compInformarImovel:formNumero',
    'compInformarImovel:formNumero:itIdentText': trimmed,
    'compInformarImovel:formNumero:btnRedirect': '',
    'javax.faces.ViewState': vs2,
  });

  const r3 = await fetchWithTimeout(imovelUrl, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded',
      Cookie: cookie,
      Origin: baseOrigin,
      Referer: imovelUrl,
    },
    body: pRedirect,
  });
  cookie = mergeCookies(cookie, r3);
  const html3 = await r3.text();
  const vs3 = html3.match(/name="javax\.faces\.ViewState"[^>]*value="([^"]+)"/)?.[1] || vs2;

  const debitosBtnId =
    html3.match(/id="(formImobiliario:[^"]+)"[^>]*>[\s\S]{0,160}?D[ÉE]BITOS EM ABERTO/i)?.[1] ||
    'formImobiliario:repeat:1:j_idt362';
  const formImobUrl = `${base}/paginas/public/imobiliario/formImobiliario.jsf`;

  // Passo 3: clicar em "DÉBITOS EM ABERTO"
  const pOpenDebitos = new URLSearchParams({
    'javax.faces.partial.ajax': 'true',
    'javax.faces.source': debitosBtnId,
    'javax.faces.partial.execute': '@all',
    [debitosBtnId]: debitosBtnId,
    formImobiliario: 'formImobiliario',
    'javax.faces.ViewState': vs3,
  });

  const r4 = await fetchWithTimeout(formImobUrl, {
    method: 'POST',
    headers: { ...ajaxHeaders, Referer: formImobUrl, Cookie: cookie },
    body: pOpenDebitos,
  });
  cookie = mergeCookies(cookie, r4);
  const x4 = await r4.text();
  const redirectTarget = x4.match(/<redirect\s+url="([^"]+)"/i)?.[1];
  const formDebitosUrl = redirectTarget
    ? `${baseOrigin}${redirectTarget}`
    : `${base}/paginas/public/imobiliario/formDebitos.jsf`;

  // Passo 4: abrir formDebitos.jsf e disparar lazyLoad()
  const r5 = await fetchWithTimeout(formDebitosUrl, {
    headers: { Cookie: cookie, Referer: formImobUrl },
  });
  cookie = mergeCookies(cookie, r5);
  const html5 = await r5.text();
  const vs5 = html5.match(/name="javax\.faces\.ViewState"[^>]*value="([^"]+)"/)?.[1] || vs3;
  const lazySource =
    html5.match(/lazyLoad\s*=\s*function\(\)\s*\{PrimeFaces\.ab\(\{s:"([^"]+)"/)?.[1] ||
    'formDebitos:j_idt874';
  const lazyUpdate =
    html5.match(/lazyLoad\s*=\s*function\(\)\s*\{PrimeFaces\.ab\(\{[^}]*u:"([^"]+)"/)?.[1] ||
    'formDebitos';

  const pLazy = new URLSearchParams({
    'javax.faces.partial.ajax': 'true',
    'javax.faces.source': lazySource,
    'javax.faces.partial.execute': '@all',
    'javax.faces.partial.render': lazyUpdate,
    [lazySource]: lazySource,
    formDebitos: 'formDebitos',
    'javax.faces.ViewState': vs5,
  });

  const r6 = await fetchWithTimeout(formDebitosUrl, {
    method: 'POST',
    headers: { ...ajaxHeaders, Referer: formDebitosUrl, Cookie: cookie },
    body: pLazy,
  });
  const x6 = await r6.text();
  const plain6 = htmlToPlainText(x6);
  const plain5 = htmlToPlainText(html5);
  const combinedPlain = `${plain5} ${plain6}`;

  const cadMatch = combinedPlain.match(/Cadastro:\s*(\d+)/i);
  const propMatch = combinedPlain.match(
    /Propriet[áa]rio:\s*(.+?)\s*(?:CPF:|CNPJ:|Informe\s+os|Endere[cç]o:|Bairro:|Valor\s+Venal:|Inscri[cç][aã]o:|O\s+im[óo]vel)/i,
  );
  const endMatch = combinedPlain.match(
    /Endere[cç]o:\s*(.+?)\s*(?:Bairro:|Valor\s+Venal:|Propriet[áa]rio:|Inscri[cç][aã]o:|O\s+im[óo]vel)/i,
  );

  const semDebitos = /n[ãa]o possui d[ée]bitos pendentes|nenhum d[ée]bito/i.test(plain6);
  const guias: GuiaMunicipioItem[] = [];

  if (!semDebitos) {
    for (const rowMatch of x6.matchAll(/<tr[^>]*role="row"[^>]*>([\s\S]*?)<\/tr>/gi)) {
      const cells = [...rowMatch[1].matchAll(/<td[^>]*>([\s\S]*?)<\/td>/gi)].map((m) =>
        htmlToPlainText(m[1]),
      );
      const moneyCell = cells.find((c) => /^\s*(?:R\$\s*)?\d{1,3}(?:\.\d{3})*,\d{2}\s*$/.test(c));
      if (moneyCell && !/Total/i.test(cells.join(' '))) {
        const dateCell = cells.find((c) => /\d{2}\/\d{2}\/\d{4}/.test(c)) || '—';
        guias.push({
          tributo: cells.find((c) => /IPTU|TAXA|D[IÍ]VIDA/i.test(c)) || 'IPTU',
          categoria: 'IPTU',
          parcela: cells.find((c) => /Única|Unica|^\d{1,2}(\/\d{1,2})?$/i.test(c)) || 'Guia',
          vencimento: dateCell,
          valor: parseBRLNumber(moneyCell),
          situacao: 'Em aberto',
          cadastro: cadMatch?.[1] || trimmed,
          contribuinte: propMatch?.[1]?.trim() || undefined,
        });
      }
    }
  }

  const valorTotal = round2(guias.reduce((acc, g) => acc + g.valor, 0));

  return {
    cityId: 'nazare-paulista-sp',
    cityNomeUf: 'Nazaré Paulista/SP',
    portalUrl: imovelUrl,
    sistema: 'Fiorilli ServiçosWeb (formDebitos.jsf)',
    identificadorConsultado: trimmed,
    tipoIdentificador: 'CADASTRO_IMOVEL',
    status: guias.length > 0 ? 'COM_GUIAS' : 'SEM_GUIAS',
    chegouNaAbaGuias: true,
    contribuinte: propMatch?.[1]?.trim() || null,
    cadastroRetornado: cadMatch?.[1] || null,
    endereco: endMatch?.[1]?.trim() || null,
    valorDevidoTotal: valorTotal,
    valorAPagar: valorTotal,
    qtdGuias: guias.length,
    guias,
    mensagemPortal:
      guias.length > 0
        ? `Acesso direto a formDebitos.jsf concluído com ${guias.length} guia(s) em aberto.`
        : 'Acesso direto a formDebitos.jsf concluído — "O imóvel informado não possui débitos pendentes".',
    consultadoEm: new Date().toISOString(),
  };
}

