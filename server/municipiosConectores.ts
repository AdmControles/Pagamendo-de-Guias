import type {
  ConsultaMunicipioResponse,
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
