export type TipoLancamento = 'COTA_UNICA' | 'PARCELA';

export interface ImovelInfo {
  id: number;
  matricula: string;
  enderecoFormatado: string;
  inscricaoImobiliariaFormatada: string;
  cib: string;
  idContribuinte: number;
  nomeContribuinte: string;
  cpfCnpjContribuinte: string;
  tipoPessoaContribuinte: string;
  situacaoContribuinte: string;
}

export interface LancamentoItem {
  id: number;
  ano: number;
  abreviatura: string;
  descricaoCredito: string;
  tipo: TipoLancamento;
  parcela: string;
  numeroParcela: number | null;
  totalParcelas: number | null;
  dataVencimento: string;
  situacao: string;
  statusVencimento: 'VENCIDO' | 'A_VENCER';
  valorLancado: number;
  valorDesconto: number;
  valorBeneficio: number;
  valorJuro: number;
  valorMulta: number;
  valorCorrecao: number;
  valorDevido: number;
  valorFinal: number;
  descontoPercentual: number | null;
  convenioId: number | null;
  codigoReferente: string;
  tipoReferente: string;
}

export interface EtapaExecucao {
  ordem: number;
  titulo: string;
  detalhe: string;
  duracaoMs: number;
}

export interface ConsultaGuiaResponse {
  inscricaoConsultada: string;
  solicitacaoId: string;
  sessionToken: string;
  servicoTitulo: string;
  imovel: ImovelInfo;
  guiaIptu: LancamentoItem | null;
  guiaTcrs: LancamentoItem | null;
  unificadaConvenioId: number | null;
  valorTotal: number;
  todosLancamentos: LancamentoItem[];
  etapas: EtapaExecucao[];
  consultadoEm: string;
}

export interface EmissaoGuiaResponse {
  debitoId?: number;
  unificada?: boolean;
  urlDocumento: string | null;
  execucaoId?: string | null;
  pdfProxyUrl?: string | null;
  protocoloEmissao: string | null;
  representacaoNumerica: string | null;
  valorDocumento: number | null;
  dataVencimento: string | null;
  qrCodePix: string | null;
}

export type MunicipioLiveStatus = 'COM_GUIAS' | 'SEM_GUIAS' | 'BLOQUEIO_EMISSAO';

export interface GuiaMunicipioItem {
  idDebito?: number;
  podeEmitirBoleto?: boolean;
  tributo: string;
  parcela: string;
  vencimento: string;
  valor: number;
  situacao: string;
  categoria?: 'IPTU' | 'Taxas';
  descricao?: string;
  cadastro?: string;
  contribuinte?: string;
  cpfCnpj?: string;
  endereco?: string;
  exercicio?: number;
  vencimentoIso?: string;
  valorLancado?: number;
  valorDesconto?: number;
  valorMulta?: number;
  valorJuros?: number;
  valorCorrecao?: number;
  jurosMultaCorrecao?: number;
  guiaRecolhimento?: string;
}

export interface EmissaoMunicipioBoletoResponse {
  cityId: string;
  cadastro: string;
  idDebito?: number;
  urlImpressao: string | null;
  pdfProxyUrl: string | null;
  linhaDigitavel: string | null;
  qrCodePix: string | null;
  valorAPagar: number | null;
}

export interface ConsultaMunicipioResponse {
  cityId: string;
  cityNomeUf: string;
  portalUrl: string;
  sistema: string;
  identificadorConsultado: string;
  tipoIdentificador: 'CADASTRO_IMOVEL' | 'CNPJ_CPF';
  status: MunicipioLiveStatus;
  chegouNaAbaGuias: boolean;
  contribuinte: string | null;
  cadastroRetornado: string | null;
  endereco: string | null;
  valorDevidoTotal: number;
  valorAPagar: number;
  qtdGuias: number;
  guias: GuiaMunicipioItem[];
  mensagemPortal: string;
  consultadoEm: string;
}

