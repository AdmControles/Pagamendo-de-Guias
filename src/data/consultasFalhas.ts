import type {
  ConsultaGuiaResponse,
  ConsultaMunicipioResponse,
} from '../types/tributos.ts';
import type { CityEntry, ImovelPlanilha, TitularVinculado } from './cities.ts';

export type ConsultaFalhaStatus = 'SEM_ACESSO' | 'SEM_GUIAS';

export interface CityFailureInfo {
  city: CityEntry;
  status: ConsultaFalhaStatus;
  motivoCategoria: string;
  motivoCurto: string;
  motivoDetalhado: string;
  portalReferencia: string;
  requisitoParaLiberar: string;
  titularesFalhos: TitularVinculado[];
  imoveis: ImovelPlanilha[];
}

export interface CnpjFailureItem {
  id: string;
  cityId: string;
  cityNomeUf: string;
  status: ConsultaFalhaStatus;
  documento: string;
  titular: string;
  motivoCategoria: string;
  motivoCurto: string;
  motivoDetalhado: string;
  portalReferencia: string;
  requisitoParaLiberar: string;
}

interface PortalReasonTemplate {
  motivoCategoria: string;
  motivoCurto: string;
  motivoDetalhado: string;
  portalReferencia: string;
  requisitoParaLiberar: string;
}

const CAPTCHA_IPM = (nome: string, host: string): PortalReasonTemplate => ({
  motivoCategoria: 'Bloqueio por CAPTCHA / reCAPTCHA',
  motivoCurto: 'Não chegou à aba de guias: bloqueio por reCAPTCHA',
  motivoDetalhado: `Mesmo com os cadastros imobiliários importados da planilha, o portal oficial de ${nome} (${host}) retorna validação automática de reCAPTCHA (_grecaptcha / HTTP 500) ao tentar acessar a emissão de guias via servidor.`,
  portalReferencia: `${host} (IPM Atende.Net)`,
  requisitoParaLiberar: 'Resolução de reCAPTCHA em navegador ou integração autenticada',
});

const CAPTCHA_MEGASOFT = (nome: string, host: string): PortalReasonTemplate => ({
  motivoCategoria: 'Bloqueio por CAPTCHA / reCAPTCHA',
  motivoCurto: 'Não chegou à aba de guias: exige reCAPTCHA v3',
  motivoDetalhado: `O portal de ${nome} (${host}) utiliza Google reCAPTCHA v3 em todas as consultas públicas de guias de IPTU, bloqueando o avanço automático mesmo informando o Nº Cadastro Prefeitura.`,
  portalReferencia: `${host} (Megasoft)`,
  requisitoParaLiberar: 'Token válido de reCAPTCHA v3 no navegador ou convênio/API municipal',
});

const PORTAL_REASONS: Record<string, PortalReasonTemplate> = {
  // Bloqueio por CAPTCHA / reCAPTCHA
  'concordia-sc': CAPTCHA_IPM('Concórdia', 'concordia.atende.net'),
  'videira-sc': CAPTCHA_IPM('Videira', 'videira.atende.net'),
  'biguacu-sc': CAPTCHA_IPM('Biguaçu', 'bigua.atende.net'),
  'xanxere-sc': CAPTCHA_IPM('Xanxerê', 'xanxere.atende.net'),
  'rio-verde-go': CAPTCHA_MEGASOFT('Rio Verde', 'rioverde.megasoftservicos.com.br'),
  'jatai-go': CAPTCHA_MEGASOFT('Jataí', 'jatai.megasoftservicos.com.br'),
  'mineiros-go': CAPTCHA_MEGASOFT('Mineiros', 'mineiros.megasoftservicos.com.br'),
  'buriti-alegre-go': CAPTCHA_MEGASOFT('Buriti Alegre', 'buritialegre.megasoftservicos.com.br'),
  'itumbiara-go': CAPTCHA_MEGASOFT('Itumbiara', 'itumbiara.megasoftservicos.com.br'),
  'lajeado-rs': CAPTCHA_MEGASOFT('Lajeado', 'lajeado.megasoftservicos.com.br'),
  'cuiaba-mt': {
    motivoCategoria: 'Bloqueio por CAPTCHA / reCAPTCHA',
    motivoCurto: 'Não chegou à aba de guias: exige CAPTCHA',
    motivoDetalhado:
      'O Portal do Contribuinte de Cuiabá valida token CAPTCHA (hdnTokenCaptcha) no formulário de FiltrarGuias, impedindo o avanço automático até as guias.',
    portalReferencia: 'portalfazenda.cuiaba.mt.gov.br',
    requisitoParaLiberar: 'Validação humana do CAPTCHA no navegador ou API autenticada',
  },
  'bastos-sp': {
    motivoCategoria: 'Bloqueio por CAPTCHA / reCAPTCHA',
    motivoCurto: 'Não chegou à aba de guias: exige CAPTCHA e login',
    motivoDetalhado:
      'O portal tributário de Bastos exige resolução de CAPTCHA e autenticação do contribuinte antes da listagem de guias.',
    portalReferencia: 'bastos.sp.gov.br',
    requisitoParaLiberar: 'Resolução de CAPTCHA ou credencial de contribuinte',
  },
  'arroio-do-meio-rs': {
    motivoCategoria: 'Bloqueio por CAPTCHA / reCAPTCHA',
    motivoCurto: 'Não chegou à aba de guias: exige CAPTCHA de imagem e login',
    motivoDetalhado:
      'O portal Multi24 de Arroio do Meio exibe formulário com CAPTCHA de imagem e autenticação (CPF/CNPJ + Senha) antes da consulta de débitos.',
    portalReferencia: 'portal.arroiodomeiors.com.br (Multi24)',
    requisitoParaLiberar: 'Resolução do CAPTCHA visual e autenticação no portal',
  },

  // Exige login / Gov.br ou sessão interativa
  'itajai-sc': {
    motivoCategoria: 'Exige login / Gov.br ou sessão autenticada',
    motivoCurto: 'Não chegou à aba de guias: exige login autenticado',
    motivoDetalhado:
      'O portal tributário de Itajaí direciona ao sistema TMI com autenticação Gov.br / contribuinte e bloqueia a emissão automática sem sessão autenticada.',
    portalReferencia: 'tributos.itajai.sc.gov.br (TMI / Gov.br)',
    requisitoParaLiberar: 'Sessão autenticada via Gov.br ou certificado e-CNPJ',
  },
  'sao-paulo-sp': {
    motivoCategoria: 'Exige login / Gov.br ou sessão autenticada',
    motivoCurto: 'Não chegou à aba de guias: exige Senha Web / Gov.br',
    motivoDetalhado:
      'A emissão de 2ª via e extrato de débitos do IPTU em São Paulo exige Senha Web, Gov.br ou validação anti-robô interativa.',
    portalReferencia: 'prefeitura.sp.gov.br (Fazenda SP)',
    requisitoParaLiberar: 'Autenticação via Senha Web / Gov.br / e-CNPJ',
  },
  'uberlandia-mg': {
    motivoCategoria: 'Exige login / Gov.br ou sessão autenticada',
    motivoCurto: 'Não chegou à aba de guias: exige login / Gov.br',
    motivoDetalhado:
      'O portal tributário de Uberlândia solicita autenticação do contribuinte para avançar até a aba de débitos detalhados do imóvel.',
    portalReferencia: 'uberlandia.mg.gov.br',
    requisitoParaLiberar: 'Autenticação via Gov.br ou senha municipal',
  },
  'porto-alegre-rs': {
    motivoCategoria: 'Exige login / Gov.br ou sessão autenticada',
    motivoCurto: 'Não chegou à aba de guias: exige login no e-CAC / Gov.br',
    motivoDetalhado:
      'Os serviços fazendários de Porto Alegre exigem login via Gov.br ou e-CAC municipal para consultar e emitir guias por inscrição.',
    portalReferencia: 'prefeitura.poa.br',
    requisitoParaLiberar: 'Autenticação via Gov.br / e-CNPJ',
  },
  'caxias-do-sul-rs': {
    motivoCategoria: 'Exige login / Gov.br ou sessão autenticada',
    motivoCurto: 'Não chegou à aba de guias: exige autenticação',
    motivoDetalhado:
      'O portal de Caxias do Sul bloqueia o acesso direto à aba de guias sem autenticação prévia ou validação anti-bot.',
    portalReferencia: 'caxias.rs.gov.br',
    requisitoParaLiberar: 'Credenciais de contribuinte no portal municipal',
  },
  'passo-fundo-rs': {
    motivoCategoria: 'Exige login / Gov.br ou sessão autenticada',
    motivoCurto: 'Não chegou à aba de guias: exige autenticação',
    motivoDetalhado:
      'O portal tributário de Passo Fundo requer acesso autenticado para consulta de débitos e geração de guias.',
    portalReferencia: 'pmpf.rs.gov.br',
    requisitoParaLiberar: 'Autenticação via Gov.br ou cadastro municipal',
  },
  'marau-rs': {
    motivoCategoria: 'Exige login / Gov.br ou sessão autenticada',
    motivoCurto: 'Não chegou à aba de guias: área administrativa exige login',
    motivoDetalhado:
      'O endereço tributário de Marau (ISSWEB) responde diretamente na área administrativa autenticada, exigindo credenciais válidas.',
    portalReferencia: 'issweb.pmmarau.com.br',
    requisitoParaLiberar: 'Usuário e senha no ISSWEB Marau',
  },
  'itabuna-ba': {
    motivoCategoria: 'Exige login / Gov.br ou sessão autenticada',
    motivoCurto: 'Não chegou à aba de guias: portal ExtJS stateful com login',
    motivoDetalhado:
      'O portal da SEFAZ Itabuna opera sobre aplicação uniGUI/ExtJS stateful que exige interação visual de sessão e autenticação para abrir o módulo de guias.',
    portalReferencia: 'publico.tributositabuna.com.br (uniGUI/ExtJS)',
    requisitoParaLiberar: 'Sessão interativa no portal ou acesso via navegador',
  },

  // Bloqueio por WAF / HTTP 403
  'rio-de-janeiro-rj': {
    motivoCategoria: 'Bloqueio de WAF / HTTP 403',
    motivoCurto: 'Não chegou à aba de guias: WAF bloqueou a requisição',
    motivoDetalhado:
      'O portal Carioca Digital / IPTU Rio responde com bloqueio de firewall ("Request Rejected") às requisições diretas de servidor.',
    portalReferencia: 'carioca.rio (WAF)',
    requisitoParaLiberar: 'Acesso via navegador com sessão liberada ou API oficial',
  },
  'curitiba-pr': {
    motivoCategoria: 'Bloqueio de WAF / HTTP 403',
    motivoCurto: 'Não chegou à aba de guias: HTTP 403 WAF + CAPTCHA',
    motivoDetalhado:
      'O emissor de DAM IPTU de Curitiba retorna HTTP 403 (WAF) em chamadas automatizadas e exige CAPTCHA / Gov.br no acesso web.',
    portalReferencia: 'iptu-dam.curitiba.pr.gov.br',
    requisitoParaLiberar: 'Acesso via navegador autenticado com liberação de WAF',
  },
  'herval-d-oeste-sc': {
    motivoCategoria: 'Bloqueio de WAF / HTTP 403',
    motivoCurto: 'Não chegou à aba de guias: portal retornou HTTP 403',
    motivoDetalhado:
      'O servidor web de Herval d\'Oeste retornou HTTP 403 Forbidden para a conexão automatizada do servidor.',
    portalReferencia: 'hervaldoeste.sc.gov.br',
    requisitoParaLiberar: 'Liberação do portal tributário para consulta automatizada',
  },

  // Timeout / indisponibilidade ou bloqueio de rede no portal
  'salvador-ba': {
    motivoCategoria: 'Timeout / portal indisponível via servidor',
    motivoCurto: 'Não chegou à aba de guias: conexão expirou no portal',
    motivoDetalhado:
      'Mesmo com o cadastro 637.150-7 importado, o portal de Salvador não respondeu dentro do limite de tempo a partir do servidor.',
    portalReferencia: 'sefaz.salvador.ba.gov.br',
    requisitoParaLiberar: 'Disponibilidade de rede para o portal da SEFAZ Salvador',
  },
  'bauru-sp': {
    motivoCategoria: 'Timeout / portal indisponível via servidor',
    motivoCurto: 'Não chegou à aba de guias: conexão expirou no portal',
    motivoDetalhado:
      'Mesmo com o cadastro 31039007 importado, o portal de Bauru (www2.bauru.sp.gov.br) recusou ou expirou a conexão direta do servidor.',
    portalReferencia: 'www2.bauru.sp.gov.br',
    requisitoParaLiberar: 'Estabilidade de acesso externo ou integração via API',
  },
  'ponta-grossa-pr': {
    motivoCategoria: 'Timeout / portal indisponível via servidor',
    motivoCurto: 'Não chegou à aba de guias: conexão expirou no portal',
    motivoDetalhado:
      'O portal de serviços tributários de Ponta Grossa não completou o handshake dentro do tempo limite durante a verificação.',
    portalReferencia: 'servicos.pontagrossa.pr.gov.br',
    requisitoParaLiberar: 'Acesso direto ao portal tributário sem bloqueio regional/rede',
  },
  'toledo-pr': {
    motivoCategoria: 'Timeout / portal indisponível via servidor',
    motivoCurto: 'Não chegou à aba de guias: portal inacessível via servidor',
    motivoDetalhado:
      'O portal tributário de Toledo falhou ao responder às requisições diretas do servidor durante a verificação.',
    portalReferencia: 'tributos.toledo.pr.gov.br',
    requisitoParaLiberar: 'Verificar URL ativa do módulo cidadão e conectividade',
  },
  'rio-claro-sp': {
    motivoCategoria: 'Timeout / portal indisponível via servidor',
    motivoCurto: 'Não chegou à aba de guias: portal inacessível via servidor',
    motivoDetalhado:
      'Mesmo com o cadastro 73461 importado, o portal de Rio Claro falhou na conexão TLS/rede a partir do servidor.',
    portalReferencia: 'prefeitura.rioclaro.sp.gov.br',
    requisitoParaLiberar: 'Conectividade de rede ao portal da prefeitura',
  },
  'sao-caetano-do-sul-sp': {
    motivoCategoria: 'Timeout / portal indisponível via servidor',
    motivoCurto: 'Não chegou à aba de guias: portal inacessível via servidor',
    motivoDetalhado:
      'Mesmo com o cadastro 03.005.0006 importado, o portal de São Caetano do Sul recusou a conexão automatizada.',
    portalReferencia: 'portal.saocaetanodosul.sp.gov.br',
    requisitoParaLiberar: 'Acesso direto via navegador ou API municipal',
  },
  'varzea-grande-mt': {
    motivoCategoria: 'Timeout / portal indisponível via servidor',
    motivoCurto: 'Não chegou à aba de guias: portal inacessível via servidor',
    motivoDetalhado:
      'Mesmo com os cadastros importados da planilha (24 imóveis em aberto), o endpoint tributário de Várzea Grande não respondeu ao servidor.',
    portalReferencia: 'agili.varzeagrande.mt.gov.br',
    requisitoParaLiberar: 'Verificar porta/URL pública do portal Ágili Várzea Grande',
  },
};

const DEFAULT_WITH_RECORDS_REASON: PortalReasonTemplate = {
  motivoCategoria: 'Portal sem conector automático ativo',
  motivoCurto: 'Não chegou à aba de guias: conector pendente de integração',
  motivoDetalhado:
    'Os imóveis e CNPJs/CPFs deste município já foram carregados da planilha, porém o portal municipal ainda exige mapeamento de conector dedicado ou validação humana (CAPTCHA/Login) para chegar à aba de guias.',
  portalReferencia: 'Portal Tributário Municipal',
  requisitoParaLiberar: 'Mapear portal público sem CAPTCHA/login ou fornecer acesso autenticado',
};

const EMPTY_DATA_REASON: PortalReasonTemplate = {
  motivoCategoria: 'Sem CNPJ/CPF ou Inscrição cadastrada',
  motivoCurto: 'Não chegou à aba de guias: sem cadastro para consulta',
  motivoDetalhado:
    'Município presente na carteira sem CNPJ/CPF nem Nº Cadastro Prefeitura importado para iniciar a navegação automática até a aba de guias.',
  portalReferencia: 'Cadastro pendente',
  requisitoParaLiberar: 'Importar CNPJ/CPF ou Nº Cadastro Prefeitura do imóvel',
};

export function getCityBlockerReason(city: CityEntry): PortalReasonTemplate {
  if (PORTAL_REASONS[city.id]) {
    return PORTAL_REASONS[city.id];
  }
  if (city.titulares.length === 0 && city.imoveis.length === 0) {
    return EMPTY_DATA_REASON;
  }
  return DEFAULT_WITH_RECORDS_REASON;
}

export function buildFailureCatalog(
  cities: CityEntry[],
  floripaData: ConsultaGuiaResponse | null,
  floripaLoading: boolean,
  floripaLiveError: string | null,
  liveMunicipios: Record<string, ConsultaMunicipioResponse | undefined> = {},
  liveMunicipioErrors: Record<string, string | undefined> = {},
): {
  cityFailures: CityFailureInfo[];
  cnpjFailures: CnpjFailureItem[];
  motivoCategorias: string[];
} {
  const cityFailures: CityFailureInfo[] = [];
  const cnpjFailures: CnpjFailureItem[] = [];

  for (const city of cities) {
    if (city.id === 'florianopolis') {
      if (floripaLoading && !floripaData && !floripaLiveError) {
        continue;
      }

      if (floripaLiveError) {
        const motivoCategoria = 'Erro de conexão / verificação no portal';
        const motivoCurto = 'Não chegou à aba de guias';
        const motivoDetalhado = `A automação não conseguiu concluir a navegação até a aba de guias em Florianópolis: ${floripaLiveError}`;
        const portalReferencia = 'tributos.floripa.sc.gov.br (Betha Cloud)';
        const requisitoParaLiberar =
          'Verificar disponibilidade do portal ou a Inscrição Imobiliária informada';

        cityFailures.push({
          city,
          status: 'SEM_ACESSO',
          motivoCategoria,
          motivoCurto,
          motivoDetalhado,
          portalReferencia,
          requisitoParaLiberar,
          titularesFalhos: city.titulares,
          imoveis: city.imoveis,
        });

        for (let i = 0; i < city.titulares.length; i++) {
          const item = city.titulares[i];
          cnpjFailures.push({
            id: `${city.id}-${item.documento}-${i}`,
            cityId: city.id,
            cityNomeUf: `${city.nome}/${city.uf}`,
            status: 'SEM_ACESSO',
            documento: item.documento,
            titular: item.titular,
            motivoCategoria,
            motivoCurto,
            motivoDetalhado,
            portalReferencia,
            requisitoParaLiberar,
          });
        }
        continue;
      }

      if (floripaData && !floripaData.guiaIptu && !floripaData.guiaTcrs) {
        const motivoCategoria = 'Sem guias em aberto';
        const motivoCurto = 'Sem guias';
        const motivoDetalhado =
          'A automação chegou até a aba de guias de Florianópolis normalmente, porém não encontrou guias em aberto para a inscrição consultada.';
        const portalReferencia = 'tributos.floripa.sc.gov.br (Betha Cloud)';
        const requisitoParaLiberar = 'Nenhuma pendência em aberto no momento';

        cityFailures.push({
          city,
          status: 'SEM_GUIAS',
          motivoCategoria,
          motivoCurto,
          motivoDetalhado,
          portalReferencia,
          requisitoParaLiberar,
          titularesFalhos: [
            {
              documento: floripaData.imovel.cpfCnpjContribuinte,
              titular: floripaData.imovel.nomeContribuinte,
            },
          ],
          imoveis: city.imoveis,
        });
        continue;
      }

      continue;
    }

    // Outras cidades com conector ao vivo (Duque de Caxias, Gaurama, Campo Grande)
    if (city.connectorId) {
      const liveRes = liveMunicipios[city.id];
      const liveErr = liveMunicipioErrors[city.id];

      if (!liveRes && !liveErr) {
        continue;
      }

      if (liveErr) {
        const motivoCategoria = 'Erro de conexão / verificação no portal';
        const motivoCurto = 'Não chegou à aba de guias';
        const motivoDetalhado = `Falha ao consultar ${city.nome}/${city.uf}: ${liveErr}`;
        const portalReferencia = 'Portal Tributário Municipal';
        const requisitoParaLiberar = 'Verificar disponibilidade do portal municipal';

        cityFailures.push({
          city,
          status: 'SEM_ACESSO',
          motivoCategoria,
          motivoCurto,
          motivoDetalhado,
          portalReferencia,
          requisitoParaLiberar,
          titularesFalhos: city.titulares,
          imoveis: city.imoveis,
        });

        for (let i = 0; i < city.titulares.length; i++) {
          const item = city.titulares[i];
          cnpjFailures.push({
            id: `${city.id}-${item.documento}-${i}`,
            cityId: city.id,
            cityNomeUf: `${city.nome}/${city.uf}`,
            status: 'SEM_ACESSO',
            documento: item.documento,
            titular: item.titular,
            motivoCategoria,
            motivoCurto,
            motivoDetalhado,
            portalReferencia,
            requisitoParaLiberar,
          });
        }
        continue;
      }

      if (liveRes?.status === 'COM_GUIAS') {
        continue;
      }

      if (liveRes?.status === 'SEM_GUIAS') {
        const motivoCategoria = 'Sem guias em aberto';
        const motivoCurto = 'Sem guias';
        const motivoDetalhado = liveRes.mensagemPortal;
        const portalReferencia = `${liveRes.portalUrl} (${liveRes.sistema})`;
        const requisitoParaLiberar = 'Nenhuma pendência em aberto retornada pelo portal';

        cityFailures.push({
          city,
          status: 'SEM_GUIAS',
          motivoCategoria,
          motivoCurto,
          motivoDetalhado,
          portalReferencia,
          requisitoParaLiberar,
          titularesFalhos: city.titulares,
          imoveis: city.imoveis,
        });

        for (let i = 0; i < city.titulares.length; i++) {
          const item = city.titulares[i];
          cnpjFailures.push({
            id: `${city.id}-${item.documento}-${i}`,
            cityId: city.id,
            cityNomeUf: `${city.nome}/${city.uf}`,
            status: 'SEM_GUIAS',
            documento: item.documento,
            titular: item.titular,
            motivoCategoria,
            motivoCurto,
            motivoDetalhado,
            portalReferencia,
            requisitoParaLiberar,
          });
        }
        continue;
      }

      if (liveRes?.status === 'BLOQUEIO_EMISSAO') {
        const motivoCategoria = 'Exige login / Gov.br ou sessão autenticada';
        const motivoCurto = 'Portal restringe emissão de guia sem login (Tributo 300)';
        const motivoDetalhado = liveRes.mensagemPortal;
        const portalReferencia = `${liveRes.portalUrl} (${liveRes.sistema})`;
        const requisitoParaLiberar =
          'Autenticação do contribuinte no SIAT Campo Grande para liberar consulta/emissão do Tributo 300';

        cityFailures.push({
          city,
          status: 'SEM_ACESSO',
          motivoCategoria,
          motivoCurto,
          motivoDetalhado,
          portalReferencia,
          requisitoParaLiberar,
          titularesFalhos: city.titulares,
          imoveis: city.imoveis,
        });

        for (let i = 0; i < city.titulares.length; i++) {
          const item = city.titulares[i];
          cnpjFailures.push({
            id: `${city.id}-${item.documento}-${i}`,
            cityId: city.id,
            cityNomeUf: `${city.nome}/${city.uf}`,
            status: 'SEM_ACESSO',
            documento: item.documento,
            titular: item.titular,
            motivoCategoria,
            motivoCurto,
            motivoDetalhado,
            portalReferencia,
            requisitoParaLiberar,
          });
        }
        continue;
      }
    }

    const template = getCityBlockerReason(city);

    cityFailures.push({
      city,
      status: 'SEM_ACESSO',
      motivoCategoria: template.motivoCategoria,
      motivoCurto: template.motivoCurto,
      motivoDetalhado: template.motivoDetalhado,
      portalReferencia: template.portalReferencia,
      requisitoParaLiberar: template.requisitoParaLiberar,
      titularesFalhos: city.titulares,
      imoveis: city.imoveis,
    });

    for (let i = 0; i < city.titulares.length; i++) {
      const item = city.titulares[i];
      cnpjFailures.push({
        id: `${city.id}-${item.documento}-${i}`,
        cityId: city.id,
        cityNomeUf: `${city.nome}/${city.uf}`,
        status: 'SEM_ACESSO',
        documento: item.documento,
        titular: item.titular,
        motivoCategoria: template.motivoCategoria,
        motivoCurto: template.motivoCurto,
        motivoDetalhado: template.motivoDetalhado,
        portalReferencia: template.portalReferencia,
        requisitoParaLiberar: template.requisitoParaLiberar,
      });
    }
  }

  const motivoSet = new Set<string>();
  for (const item of cityFailures) {
    if (item.status === 'SEM_ACESSO') {
      motivoSet.add(item.motivoCategoria);
    }
  }

  return {
    cityFailures,
    cnpjFailures,
    motivoCategorias: Array.from(motivoSet).sort((a, b) => a.localeCompare(b, 'pt-BR')),
  };
}
