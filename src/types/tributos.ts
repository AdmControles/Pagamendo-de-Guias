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
  valorTotal: number;
  todosLancamentos: LancamentoItem[];
  etapas: EtapaExecucao[];
  consultadoEm: string;
}

export interface EmissaoGuiaResponse {
  debitoId?: number;
  urlDocumento: string | null;
  protocoloEmissao: string | null;
  representacaoNumerica: string | null;
  valorDocumento: number | null;
  dataVencimento: string | null;
  qrCodePix: string | null;
}
