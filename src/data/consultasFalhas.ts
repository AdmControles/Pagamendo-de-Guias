import type {
  ConsultaGuiaResponse,
  ConsultaMunicipioResponse,
} from '../types/tributos.ts';
import type { CityEntry, ImovelPlanilha, TitularVinculado } from './cities.ts';

export type AcessoFilterStatus = 'COM_ACESSO' | 'SEM_ACESSO';
export type ConsultaFalhaStatus = 'COM_GUIAS' | 'SEM_GUIAS' | 'SEM_ACESSO';

export interface CityConsultaInfo {
  city: CityEntry;
  acessoStatus: AcessoFilterStatus;
  status: ConsultaFalhaStatus;
  hasInscricao: boolean;
  qtdImoveisComCadastro: number;
  valorTotal: number;
  qtdGuias: number;
  motivoCategoria: string;
  motivoCurto: string;
  motivoDetalhado: string;
  portalReferencia: string;
  requisitoParaLiberar: string;
  titularesLista: TitularVinculado[];
  imoveis: ImovelPlanilha[];
}

export interface CnpjConsultaItem {
  id: string;
  cityId: string;
  cityNomeUf: string;
  acessoStatus: AcessoFilterStatus;
  status: ConsultaFalhaStatus;
  hasInscricao: boolean;
  documento: string;
  titular: string;
  motivoCategoria: string;
  motivoCurto: string;
  motivoDetalhado: string;
  portalReferencia: string;
  requisitoParaLiberar: string;
}

export interface MotivoBreakdownItem {
  motivo: string;
  cidadesCount: number;
  imoveisCount: number;
  cnpjsCount: number;
}

export interface ConsultasOverviewStats {
  totalCidades: number;
  cidadesComAcesso: number;
  cidadesSemAcesso: number;
  totalImoveis: number;
  totalImoveisComCadastro: number;
  imoveisComAcesso: number;
  imoveisSemAcesso: number;
  totalCnpjs: number;
  cnpjsComAcesso: number;
  cnpjsSemAcesso: number;
  semAcessoComInscricao: number;
  semAcessoSemInscricao: number;
  motivoBreakdown: MotivoBreakdownItem[];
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
  motivoDetalhado: `Mesmo com os cadastros imobiliários importados da planilha (não falta inscrição), o portal oficial de ${nome} (${host}) retorna validação automática de reCAPTCHA (_grecaptcha / HTTP 500) ao tentar acessar a emissão de guias via servidor.`,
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

const BETHA_TIMEOUT = (nome: string, url: string): PortalReasonTemplate => ({
  motivoCategoria: 'Timeout / portal indisponível via servidor',
  motivoCurto: 'Não chegou à aba de guias: Betha CdWeb expirou no servidor',
  motivoDetalhado: `Mesmo com os cadastros imobiliários importados da planilha, o portal oficial de ${nome} na plataforma Betha CdWeb (${url}) não completou conexão/handshake a partir do servidor dentro do tempo limite.`,
  portalReferencia: `${url} (Betha CdWeb)`,
  requisitoParaLiberar: 'Conectividade de rede externa ao domínio e-gov.betha.com.br ou abertura via navegador',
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
      'Apesar de possuir inscrição importada, o Portal do Contribuinte de Cuiabá valida token CAPTCHA (hdnTokenCaptcha) no formulário de FiltrarGuias, impedindo o avanço automático até as guias.',
    portalReferencia: 'portalfazenda.cuiaba.mt.gov.br',
    requisitoParaLiberar: 'Validação humana do CAPTCHA no navegador ou API autenticada',
  },
  'bastos-sp': {
    motivoCategoria: 'Bloqueio por CAPTCHA / reCAPTCHA',
    motivoCurto: 'Não chegou à aba de guias: exige CAPTCHA e login',
    motivoDetalhado:
      'Apesar de possuir inscrição importada (321850), o portal tributário de Bastos exige resolução de CAPTCHA e autenticação do contribuinte antes da listagem de guias.',
    portalReferencia: 'bastos.sp.gov.br',
    requisitoParaLiberar: 'Resolução de CAPTCHA ou credencial de contribuinte',
  },
  'arroio-do-meio-rs': {
    motivoCategoria: 'Bloqueio por CAPTCHA / reCAPTCHA',
    motivoCurto: 'Não chegou à aba de guias: exige CAPTCHA de imagem e login',
    motivoDetalhado:
      'Apesar de possuir inscrições importadas da planilha, o portal Multi24 de Arroio do Meio exibe formulário com CAPTCHA de imagem e autenticação (CPF/CNPJ + Senha) antes da consulta de débitos.',
    portalReferencia: 'portal.arroiodomeiors.com.br (Multi24)',
    requisitoParaLiberar: 'Resolução do CAPTCHA visual e autenticação no portal',
  },

  // Exige login / Gov.br ou sessão interativa
  'itajai-sc': {
    motivoCategoria: 'Exige login / Gov.br ou sessão autenticada',
    motivoCurto: 'Não chegou à aba de guias: exige login autenticado',
    motivoDetalhado:
      'Apesar de possuir inscrições imobiliárias importadas da planilha, o portal tributário de Itajaí direciona ao sistema TMI com autenticação Gov.br / contribuinte e bloqueia a emissão automática sem sessão autenticada.',
    portalReferencia: 'tributos.itajai.sc.gov.br (TMI / Gov.br)',
    requisitoParaLiberar: 'Sessão autenticada via Gov.br ou certificado e-CNPJ',
  },
  'sao-paulo-sp': {
    motivoCategoria: 'Exige login / Gov.br ou sessão autenticada',
    motivoCurto: 'Não chegou à aba de guias: exige Senha Web / Gov.br',
    motivoDetalhado:
      'Os SQLs/inscrições já estão importados, porém a emissão de 2ª via e extrato de débitos do IPTU em São Paulo exige Senha Web, Gov.br ou validação anti-robô interativa.',
    portalReferencia: 'prefeitura.sp.gov.br (Fazenda SP)',
    requisitoParaLiberar: 'Autenticação via Senha Web / Gov.br / e-CNPJ',
  },
  'uberlandia-mg': {
    motivoCategoria: 'Exige login / Gov.br ou sessão autenticada',
    motivoCurto: 'Não chegou à aba de guias: exige login / Gov.br',
    motivoDetalhado:
      'Apesar de possuir os cadastros importados, o portal tributário de Uberlândia solicita autenticação do contribuinte para avançar até a aba de débitos detalhados do imóvel.',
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
      'Apesar de possuir a inscrição 01.0267.1014.5.001, o portal da SEFAZ Itabuna opera sobre aplicação uniGUI/ExtJS stateful que exige interação visual de sessão e autenticação para abrir o módulo de guias.',
    portalReferencia: 'publico.tributositabuna.com.br (uniGUI/ExtJS)',
    requisitoParaLiberar: 'Sessão interativa no portal ou acesso via navegador',
  },

  // Bloqueio por WAF / HTTP 403
  'rio-de-janeiro-rj': {
    motivoCategoria: 'Bloqueio de WAF / HTTP 403',
    motivoCurto: 'Não chegou à aba de guias: WAF bloqueou a requisição',
    motivoDetalhado:
      'Apesar de possuir as inscrições importadas da planilha, o portal Carioca Digital / IPTU Rio responde com bloqueio de firewall ("Request Rejected") às requisições diretas de servidor.',
    portalReferencia: 'carioca.rio (WAF)',
    requisitoParaLiberar: 'Acesso via navegador com sessão liberada ou API oficial',
  },
  'curitiba-pr': {
    motivoCategoria: 'Bloqueio de WAF / HTTP 403',
    motivoCurto: 'Não chegou à aba de guias: HTTP 403 WAF + CAPTCHA',
    motivoDetalhado:
      'Apesar de possuir as inscrições importadas da planilha, o emissor de DAM IPTU de Curitiba retorna HTTP 403 (WAF) em chamadas automatizadas e exige CAPTCHA / Gov.br no acesso web.',
    portalReferencia: 'iptu-dam.curitiba.pr.gov.br',
    requisitoParaLiberar: 'Acesso via navegador autenticado com liberação de WAF',
  },
  'herval-d-oeste-sc': {
    motivoCategoria: 'Bloqueio de WAF / HTTP 403',
    motivoCurto: 'Não chegou à aba de guias: portal retornou HTTP 403',
    motivoDetalhado:
      'Apesar de possuir 30 imóveis com Nº Cadastro importados, o servidor web de Herval d\'Oeste retornou HTTP 403 Forbidden para a conexão automatizada.',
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

  // 25 portais verificados ao vivo a partir dos Nº Cadastro Prefeitura importados
  'lucas-do-rio-verde-mt': BETHA_TIMEOUT(
    'Lucas do Rio Verde',
    'e-gov.betha.com.br/cdweb/resource.faces?params=H-q7s3flArKrOD2DH3bTnQ==',
  ),
  'dourados-ms': BETHA_TIMEOUT(
    'Dourados',
    'e-gov.betha.com.br/cdweb/03114-394/contribuinte/rel_guiaiptu.faces',
  ),
  'capinzal-sc': BETHA_TIMEOUT(
    'Capinzal',
    'e-gov.betha.com.br/cdweb/resource.faces?params=zF8ANHZyD2mPiu3_LW4Cpw==',
  ),
  'erval-velho-sc': BETHA_TIMEOUT(
    'Erval Velho',
    'e-gov.betha.com.br/cdweb/resource.faces?params=J8CtPCjJE1xp9Zu1B47x3g==',
  ),
  'quilombo-sc': BETHA_TIMEOUT(
    'Quilombo',
    'e-gov.betha.com.br/cdweb/resource.faces?params=FaNitdiF6pi0AmZRcWFxoA==',
  ),
  'ribeirao-das-neves-mg': BETHA_TIMEOUT(
    'Ribeirão das Neves',
    'e-gov.betha.com.br/cdweb/03114-522/main.faces',
  ),
  'nova-mutum-mt': {
    motivoCategoria: 'Timeout / portal indisponível via servidor',
    motivoCurto: 'Não chegou à aba de guias: portal Coplan inacessível via servidor',
    motivoDetalhado:
      'Mesmo com 303 imóveis cadastrados da planilha, o portal tributário oficial de Nova Mutum (gp.srv.br) não respondeu às requisições de rede a partir do servidor.',
    portalReferencia: 'https://www.gp.srv.br/tributario/novamutum/portal_serv_capa?6',
    requisitoParaLiberar: 'Conectividade de rede externa ao domínio gp.srv.br ou consulta via navegador',
  },
  'francisco-beltrao-pr': {
    motivoCategoria: 'Timeout / portal indisponível via servidor',
    motivoCurto: 'Não chegou à aba de guias: Equiplano porta 7035 inacessível e IDS exige login',
    motivoDetalhado:
      'Apesar de possuir 51 imóveis importados, o portal Equiplano (porta 7035) não respondeu via servidor e o novo portal cidadão (franciscobeltrao-portal.ids.inf.br) exige autenticação do contribuinte.',
    portalReferencia: 'franciscobeltraopr.equiplano.com.br:7035 / franciscobeltrao-portal.ids.inf.br',
    requisitoParaLiberar: 'Acesso à porta 7035 Equiplano ou credenciais no Portal Cidadão IDS',
  },
  'dois-vizinhos-pr': {
    motivoCategoria: 'Timeout / portal indisponível via servidor',
    motivoCurto: 'Não chegou à aba de guias: Equiplano porta 7068 inacessível via servidor',
    motivoDetalhado:
      'Mesmo com 4 imóveis cadastrados, o módulo contribuinte Equiplano de Dois Vizinhos (porta 7068) falhou na conexão direta a partir do servidor.',
    portalReferencia: 'https://doisvizinhospr.equiplano.com.br:7068/contribuinte/',
    requisitoParaLiberar: 'Liberação/acesso de rede à porta 7068 do portal Equiplano',
  },
  'embu-das-artes-sp': {
    motivoCategoria: 'Timeout / portal indisponível via servidor',
    motivoCurto: 'Não chegou à aba de guias: portal expirou e direciona ao Poupatempo / Gov.br',
    motivoDetalhado:
      'Apesar de possuir inscrição importada, o portal de serviços tributários de Embu das Artes (cidadeembudasartes.sp.gov.br) expirou no servidor e encaminha emissões de 2ª via para sessão autenticada.',
    portalReferencia: 'cidadeembudasartes.sp.gov.br (Poupatempo / Gov.br)',
    requisitoParaLiberar: 'Acesso direto autenticado no portal cidadão / Poupatempo SP',
  },
  'londrina-pr': {
    motivoCategoria: 'Timeout / portal indisponível via servidor',
    motivoCurto: 'Portal retornou "Serviço Indisponível — encerramento de exercício"',
    motivoDetalhado:
      'O emissor online de 2ª via de IPTU de Londrina respondeu HTTP 200 porém exibindo aviso oficial de manutenção/encerramento de exercício ("Serviço Indisponível"), impedindo consulta às guias.',
    portalReferencia: 'https://www2.londrina.pr.gov.br/sistemas/iptu/segundavia/',
    requisitoParaLiberar: 'Reabertura do sistema público de 2ª via pela Prefeitura de Londrina',
  },
  'recife-pe': {
    motivoCategoria: 'Bloqueio por CAPTCHA / reCAPTCHA',
    motivoCurto: 'Não chegou à aba de guias: exige reCAPTCHA e login no Recife em Dia',
    motivoDetalhado:
      'Apesar de possuir 20 inscrições importadas, o portal Recife em Dia (emitirDamIptu) exige validação Google reCAPTCHA e redireciona à autenticação (/sfin/contribuinte/login).',
    portalReferencia: 'https://recifeemdia.recife.pe.gov.br/emitirDamIptu',
    requisitoParaLiberar: 'Resolução de reCAPTCHA e login autenticado no Recife em Dia',
  },
  'ivoti-rs': {
    motivoCategoria: 'Bloqueio por CAPTCHA / reCAPTCHA',
    motivoCurto: 'Não chegou à aba de guias: portal Multi24 exige CAPTCHA visual',
    motivoDetalhado:
      'Apesar de possuir 9 inscrições importadas, o portal Multi24 de Ivoti bloqueia a entrada de consultas com CAPTCHA visual.',
    portalReferencia: 'https://ivoti.multi24h.com.br/multi24/sistemas/portal/',
    requisitoParaLiberar: 'Resolução humana do CAPTCHA visual no navegador',
  },
  'tatui-sp': {
    motivoCategoria: 'Bloqueio por CAPTCHA / reCAPTCHA',
    motivoCurto: 'Não chegou à aba de guias: protegido por Cloudflare Turnstile',
    motivoDetalhado:
      'Apesar de possuir 6 inscrições importadas, o Portal do Cidadão de Tatuí exige verificação interativa Cloudflare Turnstile para liberar consultas.',
    portalReferencia: 'https://portal.tatui.sp.gov.br/cidadao',
    requisitoParaLiberar: 'Desafio Cloudflare Turnstile em navegador ou API credenciada',
  },
  'catanduvas-sc': {
    motivoCategoria: 'Bloqueio por CAPTCHA / reCAPTCHA',
    motivoCurto: 'Não chegou à aba de guias: portal e-Pública exige reCAPTCHA',
    motivoDetalhado:
      'Apesar de possuir 3 inscrições importadas, o portal Cidadão e-Pública de Catanduvas exige token reCAPTCHA nas consultas de débitos.',
    portalReferencia: 'https://cidadao.e-publica.net/cidadao/catanduvas/portal/home',
    requisitoParaLiberar: 'Resolução de reCAPTCHA no portal e-Pública',
  },
  'caraguatatuba-sp': {
    motivoCategoria: 'Bloqueio por CAPTCHA / reCAPTCHA',
    motivoCurto: 'Não chegou à aba de guias: portal Geosiap exige CAPTCHA de imagem/áudio',
    motivoDetalhado:
      'Apesar de possuir cadastro importado (05202010), o sistema Geosiap / Siap e-GOV de Caraguatatuba exige CAPTCHA de imagem antes de consultar guias.',
    portalReferencia: 'https://caraguatatuba.geosiap.net.br/pmcaraguatatuba/websis/siapegov/pagamento_online/index.php',
    requisitoParaLiberar: 'Resolução de CAPTCHA visual no portal Geosiap',
  },
  'carambei-pr': {
    motivoCategoria: 'Exige login / Gov.br ou sessão autenticada',
    motivoCurto: 'Não chegou à aba de guias: IPM Atende.Net retornou HTTP 401 sem sessão',
    motivoDetalhado:
      'Apesar de possuir 35 inscrições importadas, a API de guias de IPTU de Carambeí no IPM Atende.Net retorna HTTP 401 (não autorizado) quando consultada sem sessão autenticada do contribuinte.',
    portalReferencia: 'https://carambei.atende.net/autoatendimento/servicos/guias-de-iptu',
    requisitoParaLiberar: 'Autenticação prévia do contribuinte no IPM Atende.Net',
  },
  'castro-pr': {
    motivoCategoria: 'Exige login / Gov.br ou sessão autenticada',
    motivoCurto: 'Não chegou à aba de guias: IPM Atende.Net exige sessão autenticada',
    motivoDetalhado:
      'Apesar de possuir inscrição importada (1171001), o autoatendimento IPM Atende.Net de Castro exige login do contribuinte para emitir ou listar guias de IPTU.',
    portalReferencia: 'https://castro.atende.net/autoatendimento/servicos/guias-de-iptu',
    requisitoParaLiberar: 'Autenticação prévia do contribuinte no IPM Atende.Net',
  },
  'jundiai-sp': {
    motivoCategoria: 'Exige login / Gov.br ou sessão autenticada',
    motivoCurto: 'Não chegou à aba de guias: exige acesso autenticado / Gov.br SP',
    motivoDetalhado:
      'Apesar de possuir 2 inscrições importadas, os serviços online de 2ª via de IPTU de Jundiaí encaminham para fluxo autenticado no portal municipal / Gov.br.',
    portalReferencia: 'https://jundiai.sp.gov.br/servicos-online/segunda-via-da-parcela-do-iptu/',
    requisitoParaLiberar: 'Login autenticado no Portal de Serviços / Gov.br',
  },
  'pato-branco-pr': {
    motivoCategoria: 'Cadastro imobiliário divergente no portal',
    motivoCurto: 'Portal Pronim retornou "Cadastro não encontrado" para 550634000',
    motivoDetalhado:
      'O portal Pronim de Pato Branco respondeu normalmente sem CAPTCHA, porém o código 550634000 importado da planilha retornou "Cadastro não encontrado" no filtro Cadastro Imobiliário (sem dígito) e o imóvel locado não possui CNPJ do locador cadastrado.',
    portalReferencia: 'https://webapp1-patobranco.cidade360.cloud/iptu/',
    requisitoParaLiberar: 'Informar o Nº Cadastro Imobiliário válido (sem dígito) ou CPF/CNPJ do proprietário',
  },
  'chapeco-sc': {
    motivoCategoria: 'Bloqueio de WAF / HTTP 403',
    motivoCurto: 'Não chegou à aba de guias: Cloudflare Challenge HTTP 403',
    motivoDetalhado:
      'Apesar de possuir 5 inscrições importadas, o domínio oficial de Chapecó (chapeco.sc.gov.br) bloqueia requisições diretas de servidor com desafio Cloudflare HTTP 403 ("Just a moment...").',
    portalReferencia: 'https://www.chapeco.sc.gov.br (Cloudflare WAF)',
    requisitoParaLiberar: 'Acesso via navegador com desafio Cloudflare aprovado ou endpoint direto sem WAF',
  },
  'viana-es': {
    motivoCategoria: 'Bloqueio de WAF / HTTP 403',
    motivoCurto: 'Não chegou à aba de guias: Cloudflare CAPTCHA HTTP 403',
    motivoDetalhado:
      'Apesar de possuir 2 inscrições importadas, o portal oficial de Viana (viana.es.gov.br) retorna bloqueio Cloudflare HTTP 403 para requisições automatizadas.',
    portalReferencia: 'https://www.viana.es.gov.br (Cloudflare WAF)',
    requisitoParaLiberar: 'Acesso via navegador ou liberação da URL direta do sistema tributário',
  },
  'benevides-pa': {
    motivoCategoria: 'Bloqueio de WAF / HTTP 403',
    motivoCurto: 'Não chegou à aba de guias: portal retornou HTTP 403 Forbidden',
    motivoDetalhado:
      'Apesar de possuir cadastro importado (13231), o portal de IPTU de Benevides (benevides.desenvolvecidade.com.br/iptu/) retornou HTTP 403 Forbidden às conexões diretas.',
    portalReferencia: 'https://benevides.desenvolvecidade.com.br/iptu/',
    requisitoParaLiberar: 'Liberação de acesso externo no portal DesenvolveCidade Benevides',
  },
  'itaitinga-ce': {
    motivoCategoria: 'Bloqueio de WAF / HTTP 403',
    motivoCurto: 'Não chegou à aba de guias: portal SSInformática retornou HTTP 403',
    motivoDetalhado:
      'Apesar de possuir cadastro importado (4514), o portal tributário de Itaitinga (itaitinga.ssinformatica.net) retornou HTTP 403 Forbidden à automação.',
    portalReferencia: 'https://itaitinga.ssinformatica.net/portal/web/certidao/contribuinte/documento',
    requisitoParaLiberar: 'Acesso autorizado no portal SSInformática Itaitinga',
  },
  'nova-ponte-mg': {
    motivoCategoria: 'Portal sem módulo de guias online ativo',
    motivoCurto: 'Site institucional da prefeitura sem emissor público de 2ª via',
    motivoDetalhado:
      'Apesar de possuir inscrição importada (01.01.001.0079.001), o site oficial novaponte.mg.gov.br não disponibiliza rota pública ativa de emissão de guias de IPTU online (rotas de serviços retornam 404).',
    portalReferencia: 'https://www.novaponte.mg.gov.br',
    requisitoParaLiberar: 'Confirmar se há portal tributário externo ativo junto à Prefeitura de Nova Ponte',
  },
};

const MISSING_INSCRICAO_REASON: PortalReasonTemplate = {
  motivoCategoria: 'Sem Nº Cadastro Prefeitura (Inscrição)',
  motivoCurto: 'Sem Nº Cadastro Prefeitura na planilha importada',
  motivoDetalhado:
    'Este município possui CNPJ/CPF vinculado, porém não há Nº Cadastro Prefeitura (Inscrição Imobiliária) preenchido na planilha importada, além de exigir mapeamento do portal municipal.',
  portalReferencia: 'Cadastro imobiliário ausente na planilha',
  requisitoParaLiberar: 'Informar o Nº Cadastro Prefeitura (Inscrição) + mapear portal municipal',
};

const DEFAULT_WITH_INSCRICAO_REASON: PortalReasonTemplate = {
  motivoCategoria: 'Portal sem conector automático ativo',
  motivoCurto: 'Já possui inscrição; portal exige conector ou CAPTCHA/Login',
  motivoDetalhado:
    'Este município já possui Nº Cadastro Prefeitura importado da planilha (não falta inscrição). Está sem acesso porque o portal municipal ainda exige validação anti-robô (CAPTCHA), autenticação ou mapeamento de conector dedicado.',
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

export function cityHasInscricao(city: CityEntry): boolean {
  return Boolean(city.inscricaoPadrao) || city.imoveis.some((im) => Boolean(im.cadastroPrefeitura));
}

export function getCityBlockerReason(city: CityEntry): PortalReasonTemplate {
  if (PORTAL_REASONS[city.id]) {
    return PORTAL_REASONS[city.id];
  }
  if (city.titulares.length === 0 && city.imoveis.length === 0) {
    return EMPTY_DATA_REASON;
  }
  if (!cityHasInscricao(city)) {
    return MISSING_INSCRICAO_REASON;
  }
  return DEFAULT_WITH_INSCRICAO_REASON;
}

export function buildFailureCatalog(
  cities: CityEntry[],
  floripaData: ConsultaGuiaResponse | null,
  floripaLoading: boolean,
  floripaLiveError: string | null,
  liveMunicipios: Record<string, ConsultaMunicipioResponse | undefined> = {},
  liveMunicipioErrors: Record<string, string | undefined> = {},
): {
  cityConsultas: CityConsultaInfo[];
  cnpjConsultas: CnpjConsultaItem[];
  motivoCategorias: string[];
  overview: ConsultasOverviewStats;
} {
  const cityConsultas: CityConsultaInfo[] = [];
  const cnpjConsultas: CnpjConsultaItem[] = [];

  for (const city of cities) {
    const hasInscricao = cityHasInscricao(city);
    const qtdImoveisComCadastro = city.imoveis.filter((im) => Boolean(im.cadastroPrefeitura)).length;

    const pushCityAndCnpjs = (entry: CityConsultaInfo) => {
      cityConsultas.push(entry);
      for (let i = 0; i < entry.titularesLista.length; i++) {
        const item = entry.titularesLista[i];
        cnpjConsultas.push({
          id: `${city.id}-${item.documento}-${i}`,
          cityId: city.id,
          cityNomeUf: `${city.nome}/${city.uf}`,
          acessoStatus: entry.acessoStatus,
          status: entry.status,
          hasInscricao: entry.hasInscricao,
          documento: item.documento,
          titular: item.titular,
          motivoCategoria: entry.motivoCategoria,
          motivoCurto: entry.motivoCurto,
          motivoDetalhado: entry.motivoDetalhado,
          portalReferencia: entry.portalReferencia,
          requisitoParaLiberar: entry.requisitoParaLiberar,
        });
      }
    };

    if (city.id === 'florianopolis') {
      if (floripaLiveError) {
        pushCityAndCnpjs({
          city,
          acessoStatus: 'SEM_ACESSO',
          status: 'SEM_ACESSO',
          hasInscricao,
          qtdImoveisComCadastro: Math.max(1, qtdImoveisComCadastro),
          valorTotal: 0,
          qtdGuias: 0,
          motivoCategoria: 'Erro de conexão / verificação no portal',
          motivoCurto: 'Não chegou à aba de guias',
          motivoDetalhado: `A automação não conseguiu concluir a navegação até a aba de guias em Florianópolis: ${floripaLiveError}`,
          portalReferencia: 'tributos.floripa.sc.gov.br (Betha Cloud)',
          requisitoParaLiberar:
            'Verificar disponibilidade do portal ou a Inscrição Imobiliária informada',
          titularesLista: city.titulares,
          imoveis: city.imoveis,
        });
        continue;
      }

      if (floripaLoading && !floripaData) {
        pushCityAndCnpjs({
          city,
          acessoStatus: 'COM_ACESSO',
          status: 'COM_GUIAS',
          hasInscricao: true,
          qtdImoveisComCadastro: Math.max(1, qtdImoveisComCadastro),
          valorTotal: 0,
          qtdGuias: 0,
          motivoCategoria: 'Acesso integrado ao vivo',
          motivoCurto: 'Consultando portal oficial...',
          motivoDetalhado: 'Consultando a aba de guias do portal Tributos Floripa (Betha Cloud).',
          portalReferencia: 'tributos.floripa.sc.gov.br (Betha Cloud)',
          requisitoParaLiberar: 'Conector ativo',
          titularesLista: city.titulares,
          imoveis: city.imoveis,
        });
        continue;
      }

      if (floripaData && !floripaData.guiaIptu && !floripaData.guiaTcrs) {
        pushCityAndCnpjs({
          city,
          acessoStatus: 'COM_ACESSO',
          status: 'SEM_GUIAS',
          hasInscricao: true,
          qtdImoveisComCadastro: Math.max(1, qtdImoveisComCadastro),
          valorTotal: 0,
          qtdGuias: 0,
          motivoCategoria: 'Acesso integrado ao vivo',
          motivoCurto: 'Com acesso · Sem guias',
          motivoDetalhado:
            'A automação chegou até a aba de guias de Florianópolis normalmente, porém não encontrou guias em aberto para a inscrição consultada.',
          portalReferencia: 'tributos.floripa.sc.gov.br (Betha Cloud)',
          requisitoParaLiberar: 'Acesso liberado',
          titularesLista: city.titulares,
          imoveis: city.imoveis,
        });
        continue;
      }

      const qtdGuias = floripaData
        ? [floripaData.guiaIptu, floripaData.guiaTcrs].filter(Boolean).length
        : 0;
      pushCityAndCnpjs({
        city,
        acessoStatus: 'COM_ACESSO',
        status: 'COM_GUIAS',
        hasInscricao: true,
        qtdImoveisComCadastro: Math.max(1, qtdImoveisComCadastro),
        valorTotal: floripaData?.valorTotal ?? 0,
        qtdGuias,
        motivoCategoria: 'Acesso integrado ao vivo',
        motivoCurto: `Com acesso · ${qtdGuias} ${qtdGuias === 1 ? 'guia' : 'guias'} em aberto`,
        motivoDetalhado:
          'Automação conectada com sucesso ao portal oficial de Florianópolis (Betha Cloud), chegando à aba de guias e retornando valores e emissão oficial.',
        portalReferencia: 'tributos.floripa.sc.gov.br (Betha Cloud)',
        requisitoParaLiberar: 'Acesso liberado',
        titularesLista: city.titulares,
        imoveis: city.imoveis,
      });
      continue;
    }

    if (city.connectorId) {
      const liveRes = liveMunicipios[city.id];
      const liveErr = liveMunicipioErrors[city.id];

      if (liveErr) {
        pushCityAndCnpjs({
          city,
          acessoStatus: 'SEM_ACESSO',
          status: 'SEM_ACESSO',
          hasInscricao,
          qtdImoveisComCadastro,
          valorTotal: 0,
          qtdGuias: 0,
          motivoCategoria: 'Erro de conexão / verificação no portal',
          motivoCurto: 'Não chegou à aba de guias',
          motivoDetalhado: `Falha ao consultar ${city.nome}/${city.uf}: ${liveErr}`,
          portalReferencia: 'Portal Tributário Municipal',
          requisitoParaLiberar: 'Verificar disponibilidade do portal municipal',
          titularesLista: city.titulares,
          imoveis: city.imoveis,
        });
        continue;
      }

      if (liveRes?.status === 'BLOQUEIO_EMISSAO') {
        pushCityAndCnpjs({
          city,
          acessoStatus: 'SEM_ACESSO',
          status: 'SEM_ACESSO',
          hasInscricao,
          qtdImoveisComCadastro,
          valorTotal: liveRes.valorDevidoTotal,
          qtdGuias: liveRes.qtdGuias,
          motivoCategoria: 'Exige login / Gov.br ou sessão autenticada',
          motivoCurto: 'Portal restringe emissão de guia sem login (Tributo 300)',
          motivoDetalhado: liveRes.mensagemPortal,
          portalReferencia: `${liveRes.portalUrl} (${liveRes.sistema})`,
          requisitoParaLiberar:
            'Autenticação do contribuinte no SIAT Campo Grande para liberar consulta/emissão do Tributo 300',
          titularesLista: city.titulares,
          imoveis: city.imoveis,
        });
        continue;
      }

      if (liveRes && !liveRes.chegouNaAbaGuias) {
        pushCityAndCnpjs({
          city,
          acessoStatus: 'SEM_ACESSO',
          status: 'SEM_ACESSO',
          hasInscricao,
          qtdImoveisComCadastro,
          valorTotal: 0,
          qtdGuias: 0,
          motivoCategoria: 'Cadastro não localizado no portal',
          motivoCurto: 'Não chegou à aba de guias com o código consultado',
          motivoDetalhado: liveRes.mensagemPortal,
          portalReferencia: `${liveRes.portalUrl} (${liveRes.sistema})`,
          requisitoParaLiberar: 'Informar um Nº Cadastro Prefeitura ou CPF/CNPJ válido no portal',
          titularesLista: city.titulares,
          imoveis: city.imoveis,
        });
        continue;
      }

      if (!liveRes || liveRes.status === 'SEM_GUIAS') {
        pushCityAndCnpjs({
          city,
          acessoStatus: 'COM_ACESSO',
          status: 'SEM_GUIAS',
          hasInscricao,
          qtdImoveisComCadastro,
          valorTotal: 0,
          qtdGuias: 0,
          motivoCategoria: 'Acesso integrado ao vivo',
          motivoCurto: 'Com acesso · Sem guias',
          motivoDetalhado:
            liveRes?.mensagemPortal ||
            `Portal oficial de ${city.nome}/${city.uf} conectado ao vivo até a aba de guias.`,
          portalReferencia: liveRes
            ? `${liveRes.portalUrl} (${liveRes.sistema})`
            : 'Portal Tributário Municipal',
          requisitoParaLiberar: 'Acesso liberado',
          titularesLista: city.titulares,
          imoveis: city.imoveis,
        });
        continue;
      }

      pushCityAndCnpjs({
        city,
        acessoStatus: 'COM_ACESSO',
        status: 'COM_GUIAS',
        hasInscricao,
        qtdImoveisComCadastro,
        valorTotal: liveRes.valorAPagar,
        qtdGuias: liveRes.qtdGuias,
        motivoCategoria: 'Acesso integrado ao vivo',
        motivoCurto: `Com acesso · ${liveRes.qtdGuias} ${liveRes.qtdGuias === 1 ? 'guia' : 'guias'} em aberto`,
        motivoDetalhado: liveRes.mensagemPortal,
        portalReferencia: `${liveRes.portalUrl} (${liveRes.sistema})`,
        requisitoParaLiberar: 'Acesso liberado',
        titularesLista: city.titulares,
        imoveis: city.imoveis,
      });
      continue;
    }

    const template = getCityBlockerReason(city);
    pushCityAndCnpjs({
      city,
      acessoStatus: 'SEM_ACESSO',
      status: 'SEM_ACESSO',
      hasInscricao,
      qtdImoveisComCadastro,
      valorTotal: 0,
      qtdGuias: 0,
      motivoCategoria: template.motivoCategoria,
      motivoCurto: template.motivoCurto,
      motivoDetalhado: template.motivoDetalhado,
      portalReferencia: template.portalReferencia,
      requisitoParaLiberar: template.requisitoParaLiberar,
      titularesLista: city.titulares,
      imoveis: city.imoveis,
    });
  }

  const motivoMap = new Map<string, MotivoBreakdownItem>();
  let cidadesComAcesso = 0;
  let cidadesSemAcesso = 0;
  let totalImoveis = 0;
  let totalImoveisComCadastro = 0;
  let imoveisComAcesso = 0;
  let imoveisSemAcesso = 0;
  let totalCnpjs = 0;
  let cnpjsComAcesso = 0;
  let cnpjsSemAcesso = 0;
  let semAcessoComInscricao = 0;
  let semAcessoSemInscricao = 0;

  for (const item of cityConsultas) {
    const imCount = item.imoveis.length;
    const cnpjCount = item.titularesLista.length;
    totalImoveis += imCount;
    totalImoveisComCadastro += item.qtdImoveisComCadastro;
    totalCnpjs += cnpjCount;

    if (item.acessoStatus === 'COM_ACESSO') {
      cidadesComAcesso += 1;
      imoveisComAcesso += imCount;
      cnpjsComAcesso += cnpjCount;
    } else {
      cidadesSemAcesso += 1;
      imoveisSemAcesso += imCount;
      cnpjsSemAcesso += cnpjCount;
      if (item.hasInscricao) semAcessoComInscricao += 1;
      else semAcessoSemInscricao += 1;

      const cur = motivoMap.get(item.motivoCategoria) ?? {
        motivo: item.motivoCategoria,
        cidadesCount: 0,
        imoveisCount: 0,
        cnpjsCount: 0,
      };
      cur.cidadesCount += 1;
      cur.imoveisCount += imCount;
      cur.cnpjsCount += cnpjCount;
      motivoMap.set(item.motivoCategoria, cur);
    }
  }

  const motivoBreakdown = Array.from(motivoMap.values()).sort(
    (a, b) => b.cidadesCount - a.cidadesCount || a.motivo.localeCompare(b.motivo, 'pt-BR'),
  );

  return {
    cityConsultas,
    cnpjConsultas,
    motivoCategorias: motivoBreakdown.map((m) => m.motivo),
    overview: {
      totalCidades: cityConsultas.length,
      cidadesComAcesso,
      cidadesSemAcesso,
      totalImoveis,
      totalImoveisComCadastro,
      imoveisComAcesso,
      imoveisSemAcesso,
      totalCnpjs,
      cnpjsComAcesso,
      cnpjsSemAcesso,
      semAcessoComInscricao,
      semAcessoSemInscricao,
      motivoBreakdown,
    },
  };
}
