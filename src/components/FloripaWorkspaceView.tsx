import { useState } from 'react';
import {
  AlertCircle,
  Check,
  ChevronDown,
  ChevronUp,
  Copy,
  ExternalLink,
  FileText,
  QrCode,
  Search,
} from 'lucide-react';
import type { ImovelPlanilha, TitularVinculado } from '../data/cities.ts';
import type {
  ConsultaGuiaResponse,
  EmissaoGuiaResponse,
  LancamentoItem,
} from '../types/tributos.ts';
import {
  formatBRL,
  formatCpfCnpj,
  formatDateBR,
  formatInscricaoInput,
} from '../utils/formatters.ts';

interface FloripaWorkspaceViewProps {
  inscricao: string;
  onInscricaoChange: (value: string) => void;
  onConsultar: (inscricaoValue: string) => void;
  loading: boolean;
  error: string | null;
  data: ConsultaGuiaResponse | null;
  titulares: TitularVinculado[];
  imoveis?: ImovelPlanilha[];
  emissoesByDebito: Record<number, EmissaoGuiaResponse>;
  emitindoDebitoId: number | null;
  emissaoErroByDebito: Record<number, string>;
  onEmitirGuia: (item: LancamentoItem) => void;
}

export function FloripaWorkspaceView({
  inscricao,
  onInscricaoChange,
  onConsultar,
  loading,
  error,
  data,
  titulares,
  imoveis = [],
  emissoesByDebito,
  emitindoDebitoId,
  emissaoErroByDebito,
  onEmitirGuia,
}: FloripaWorkspaceViewProps) {
  const [expanded, setExpanded] = useState(false);
  const [copiedTotal, setCopiedTotal] = useState(false);
  const [copiedPixDebitoId, setCopiedPixDebitoId] = useState<number | null>(null);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    onConsultar(inscricao);
  }

  async function handleCopyTotal() {
    if (!data) return;
    try {
      await navigator.clipboard.writeText(formatBRL(data.valorTotal));
      setCopiedTotal(true);
      setTimeout(() => setCopiedTotal(false), 1800);
    } catch {
      // Clipboard blocked in restricted frames
    }
  }

  async function handleCopyPix(debitoId: number, pixCode: string) {
    try {
      await navigator.clipboard.writeText(pixCode);
      setCopiedPixDebitoId(debitoId);
      setTimeout(() => setCopiedPixDebitoId(null), 1800);
    } catch {
      // Clipboard blocked in restricted frames
    }
  }

  function renderExpandedItem(label: string, item: LancamentoItem | null) {
    if (!item) {
      return (
        <div className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-5">
          <p className="text-[12px] font-medium text-[var(--muted)]">{label}</p>
          <p className="mt-2 text-[13px] text-[var(--muted)]">
            Nenhuma guia em aberto encontrada.
          </p>
        </div>
      );
    }

    const emissao = emissoesByDebito[item.id] ?? null;
    const emissaoErro = emissaoErroByDebito[item.id] ?? null;
    const isEmitindo = emitindoDebitoId === item.id;

    return (
      <div className="flex flex-col justify-between gap-4 rounded-lg border border-[var(--border)] bg-[var(--surface)] p-5">
        <div className="space-y-3">
          <div className="flex items-baseline justify-between gap-2">
            <div>
              <p className="text-[13px] font-semibold text-[var(--text)]">{item.abreviatura}</p>
              <p className="text-[12px] text-[var(--muted)]">{item.descricaoCredito}</p>
            </div>
            <span className="font-mono text-[12px] tabular-nums text-[var(--muted)]">
              {item.ano}
            </span>
          </div>

          <div className="grid grid-cols-3 gap-3 border-t border-[var(--border)] pt-3 text-[12px]">
            <div>
              <p className="text-[var(--muted)]">Lançado</p>
              <p className="mt-0.5 font-mono tabular-nums text-[var(--text)]">
                {formatBRL(item.valorLancado)}
              </p>
            </div>
            <div>
              <p className="text-[var(--muted)]">
                {item.descontoPercentual ? `Desconto (${item.descontoPercentual}%)` : 'Desconto'}
              </p>
              <p className="mt-0.5 font-mono tabular-nums text-[var(--muted)]">
                {item.valorDesconto > 0 ? `- ${formatBRL(item.valorDesconto)}` : '—'}
              </p>
            </div>
            <div>
              <p className="text-[var(--muted)]">Vencimento</p>
              <p className="mt-0.5 font-mono tabular-nums text-[var(--text)]">
                {formatDateBR(item.dataVencimento)}
              </p>
            </div>
          </div>
        </div>

        <div className="space-y-2.5 border-t border-[var(--border)] pt-3">
          {item.convenioId && (
            <button
              type="button"
              onClick={() => onEmitirGuia(item)}
              disabled={isEmitindo}
              className="inline-flex h-9 w-full items-center justify-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--surface-raised)] px-3.5 text-[12px] font-medium text-[var(--text)] transition-colors hover:bg-[var(--surface-hover)] disabled:cursor-not-allowed disabled:opacity-60"
            >
              <FileText className="h-3.5 w-3.5 text-[var(--muted)]" />
              <span>
                {isEmitindo ? 'Gerando boleto...' : `Emitir boleto (${item.abreviatura})`}
              </span>
            </button>
          )}

          {emissaoErro && <p className="text-[12px] text-red-400">{emissaoErro}</p>}

          {emissao && (
            <div className="space-y-2 rounded-md border border-[var(--border)] bg-[var(--surface-raised)] p-3 text-[12px]">
              <p className="text-[var(--muted)]">
                Protocolo:{' '}
                <span className="font-mono tabular-nums text-[var(--text)]">
                  {emissao.protocoloEmissao ?? '—'}
                </span>
              </p>
              {emissao.representacaoNumerica && (
                <p className="font-mono text-[11px] tabular-nums text-[var(--muted)] break-all">
                  {emissao.representacaoNumerica}
                </p>
              )}
              <div className="flex flex-wrap items-center gap-2 pt-1">
                {emissao.qrCodePix && (
                  <button
                    type="button"
                    onClick={() => void handleCopyPix(item.id, emissao.qrCodePix!)}
                    className="inline-flex h-8 items-center gap-1.5 rounded-md border border-[var(--border)] bg-[var(--surface)] px-2.5 text-[12px] text-[var(--text)] hover:bg-[var(--surface-hover)]"
                  >
                    {copiedPixDebitoId === item.id ? (
                      <Check className="h-3.5 w-3.5 text-[var(--emerald)]" />
                    ) : (
                      <QrCode className="h-3.5 w-3.5 text-[var(--muted)]" />
                    )}
                    <span>{copiedPixDebitoId === item.id ? 'PIX copiado' : 'Copiar PIX'}</span>
                  </button>
                )}
                {emissao.urlDocumento && (
                  <a
                    href={emissao.urlDocumento}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-8 items-center gap-1.5 rounded-md border border-[var(--blue-border)] bg-[var(--blue-bg)] px-3 text-[12px] font-medium text-[var(--blue)] hover:brightness-110"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    <span>Abrir boleto PDF</span>
                  </a>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="h-full overflow-y-auto p-5 sm:p-8">
      <div className="mx-auto max-w-[920px] space-y-5">
        {/* Cabeçalho discreto da cidade + inscrição */}
        <div className="flex flex-col justify-between gap-4 border-b border-[var(--border)] pb-5 sm:flex-row sm:items-end">
          <div className="space-y-1">
            <p className="text-[12px] text-[var(--muted)]">Santa Catarina · Guia com menor vencimento</p>
            <h1 className="text-[22px] font-semibold tracking-tight text-[var(--text)]">
              Florianópolis
            </h1>
            {data && data.valorTotal > 0 && data.imovel.nomeContribuinte && (
              <p className="text-[13px] text-[var(--muted)]">
                Titular:{' '}
                <span className="font-medium text-[var(--text)]">
                  {data.imovel.nomeContribuinte}
                </span>{' '}
                <span className="font-mono text-[12px] tabular-nums">
                  ({formatCpfCnpj(data.imovel.cpfCnpjContribuinte)})
                </span>
              </p>
            )}
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-2 sm:flex-row sm:items-end">
            <div className="flex flex-col gap-1">
              <label
                htmlFor="workspace-inscricao"
                className="text-[11px] font-medium text-[var(--muted)]"
              >
                Inscrição Imobiliária
              </label>
              <input
                id="workspace-inscricao"
                type="text"
                inputMode="numeric"
                value={inscricao}
                onChange={(e) => onInscricaoChange(formatInscricaoInput(e.target.value))}
                placeholder="51.67.067.0627.001.047"
                className="h-9 w-full rounded-[7px] border border-[var(--border)] bg-[var(--surface)] px-3 font-mono text-[13px] tabular-nums text-[var(--text)] placeholder:text-[var(--muted)] focus:border-[var(--blue)] focus:outline-none sm:w-52"
              />
            </div>
            <button
              type="submit"
              disabled={loading || !inscricao.trim()}
              className="inline-flex h-9 items-center justify-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--surface-raised)] px-3.5 text-[13px] font-medium text-[var(--text)] transition-colors hover:bg-[var(--surface-hover)] disabled:cursor-not-allowed disabled:opacity-60 whitespace-nowrap shrink-0"
            >
              <Search className="h-3.5 w-3.5 text-[var(--muted)]" />
              <span>{loading ? 'Buscando...' : 'Consultar'}</span>
            </button>
          </form>
        </div>

        {/* Erro */}
        {error && (
          <div
            role="alert"
            className="flex flex-col justify-between gap-3 rounded-lg border border-[var(--border)] bg-[var(--surface)] p-4 text-[var(--text)] sm:flex-row sm:items-center"
          >
            <div className="flex items-start gap-2.5">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-400" />
              <div className="space-y-0.5">
                <p className="text-[13px] font-medium">Não foi possível consultar Florianópolis</p>
                <p className="text-[12px] text-[var(--muted)]">{error}</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => onConsultar(inscricao)}
              className="h-8 rounded-md border border-[var(--border)] bg-[var(--surface-raised)] px-3 text-[12px] text-[var(--text)] hover:bg-[var(--surface-hover)] whitespace-nowrap shrink-0"
            >
              Tentar novamente
            </button>
          </div>
        )}

        {/* Loading skeleton */}
        {loading && (
          <div className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-6">
            <div className="animate-pulse space-y-5">
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
                {[0, 1, 2].map((i) => (
                  <div key={i} className="space-y-2">
                    <div className="h-3 w-20 rounded bg-[var(--surface-raised)]" />
                    <div className="h-8 w-36 rounded bg-[var(--surface-raised)]" />
                  </div>
                ))}
              </div>
              <div className="space-y-2 border-t border-[var(--border)] pt-4">
                <div className="h-3.5 w-3/4 rounded bg-[var(--surface-raised)]" />
                <div className="h-3.5 w-48 rounded bg-[var(--surface-raised)]" />
              </div>
            </div>
          </div>
        )}

        {/* Card Principal (único e sereno) */}
        {!loading && data && (
          <section
            aria-label="Resumo da guia"
            className="overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--surface)]"
          >
            {/* Bloco de valores: Total, IPTU e Taxas */}
            <div className="p-6">
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
                {/* Total */}
                <div className="space-y-1">
                  <p className="text-[12px] text-[var(--muted)]">Valor Total</p>
                  <p className="font-mono text-[28px] font-semibold leading-tight tracking-tight tabular-nums text-[var(--text)]">
                    {formatBRL(data.valorTotal)}
                  </p>
                  <p className="text-[12px] text-[var(--muted)]">
                    {!data.guiaIptu && !data.guiaTcrs
                      ? 'Sem guias — aba de guias acessada sem pendências em aberto'
                      : 'IPTU + Taxas'}
                  </p>
                </div>

                {/* IPTU */}
                <div className="space-y-1 sm:border-l sm:border-[var(--border)] sm:pl-6">
                  <p className="text-[12px] text-[var(--muted)]">IPTU</p>
                  <p className="font-mono text-[22px] font-medium leading-tight tabular-nums text-[var(--text)]">
                    {data.guiaIptu ? formatBRL(data.guiaIptu.valorFinal) : '—'}
                  </p>
                  <p className="text-[12px] text-[var(--muted)]">
                    {data.guiaIptu
                      ? `${data.guiaIptu.parcela} · Venc. ${formatDateBR(data.guiaIptu.dataVencimento)}`
                      : 'Sem débito em aberto'}
                  </p>
                </div>

                {/* Taxas (TCRS) */}
                <div className="space-y-1 sm:border-l sm:border-[var(--border)] sm:pl-6">
                  <p className="text-[12px] text-[var(--muted)]">Taxas (TCRS)</p>
                  <p className="font-mono text-[22px] font-medium leading-tight tabular-nums text-[var(--text)]">
                    {data.guiaTcrs ? formatBRL(data.guiaTcrs.valorFinal) : '—'}
                  </p>
                  <p className="text-[12px] text-[var(--muted)]">
                    {data.guiaTcrs
                      ? `${data.guiaTcrs.parcela} · Venc. ${formatDateBR(data.guiaTcrs.dataVencimento)}`
                      : 'Sem débito em aberto'}
                  </p>
                </div>
              </div>
            </div>

            {/* Descrição cadastral no formato exato solicitado + ações discretas */}
            <div className="flex flex-col justify-between gap-4 border-t border-[var(--border)] bg-[var(--surface-raised)]/60 px-6 py-4 sm:flex-row sm:items-end">
              <div className="space-y-0.5 text-[12px] leading-relaxed text-[var(--muted)]">
                <p className="text-[var(--text)]">{data.imovel.enderecoFormatado}</p>
                <p>
                  Inscrição:{' '}
                  <span className="font-mono tabular-nums text-[var(--text)]">
                    {data.imovel.inscricaoImobiliariaFormatada}
                  </span>
                </p>
                <p>
                  CIB: <span className="font-mono text-[var(--text)]">{data.imovel.cib}</span>
                </p>
                <p>
                  Contribuinte:{' '}
                  <span className="text-[var(--text)]">
                    {data.imovel.nomeContribuinte} (
                    <span className="font-mono tabular-nums">
                      {formatCpfCnpj(data.imovel.cpfCnpjContribuinte)}
                    </span>
                    )
                  </span>
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => void handleCopyTotal()}
                  className="inline-flex h-8 items-center gap-1.5 rounded-md border border-[var(--border)] bg-[var(--surface)] px-3 text-[12px] text-[var(--muted)] transition-colors hover:bg-[var(--surface-hover)] hover:text-[var(--text)] whitespace-nowrap shrink-0"
                >
                  {copiedTotal ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[var(--emerald)]" />
                      <span>Copiado</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copiar total</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => setExpanded((prev) => !prev)}
                  aria-expanded={expanded}
                  className="inline-flex h-8 items-center gap-1.5 rounded-md border border-[var(--border)] bg-[var(--surface)] px-3 text-[12px] font-medium text-[var(--text)] transition-colors hover:bg-[var(--surface-hover)] whitespace-nowrap shrink-0"
                >
                  <span>{expanded ? 'Minimizar' : 'Expandir'}</span>
                  {expanded ? (
                    <ChevronUp className="h-3.5 w-3.5 text-[var(--muted)]" />
                  ) : (
                    <ChevronDown className="h-3.5 w-3.5 text-[var(--muted)]" />
                  )}
                </button>
              </div>
            </div>
          </section>
        )}

        {/* Conteúdo abaixo só aparece quando o usuário clica em Expandir */}
        {!loading && data && expanded && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {renderExpandedItem('IPTU', data.guiaIptu)}
              {renderExpandedItem('Taxas (TCRS)', data.guiaTcrs)}
            </div>

            {imoveis.length > 0 && (
              <section className="overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--surface)]">
                <div className="flex items-center justify-between border-b border-[var(--border)] bg-[var(--surface-raised)] px-4 py-2.5">
                  <p className="text-[12px] font-medium text-[var(--text)]">
                    Imóveis da Planilha em Florianópolis (Nº Cadastro Prefeitura)
                  </p>
                  <span className="font-mono text-[11px] tabular-nums text-[var(--muted)]">
                    {imoveis.length} {imoveis.length === 1 ? 'imóvel' : 'imóveis'}
                  </span>
                </div>
                <div className="max-h-64 divide-y divide-[var(--border)] overflow-y-auto">
                  {imoveis.map((im, idx) => (
                    <div
                      key={`${im.cadastroPrefeitura}-${im.matricula}-${idx}`}
                      className="flex flex-col justify-between gap-2 px-4 py-2.5 text-[12px] sm:flex-row sm:items-center"
                    >
                      <div className="min-w-0">
                        <p className="truncate font-medium text-[var(--text)]">{im.nomeImovel}</p>
                        <p className="text-[11px] text-[var(--muted)]">
                          {im.situacao || '—'} · Matrícula: {im.matricula || '—'}
                        </p>
                      </div>
                      <div className="flex items-center gap-2.5 shrink-0">
                        <span className="font-mono tabular-nums text-[var(--muted)]">
                          {im.cadastroPrefeitura || '—'}
                        </span>
                        {im.cadastroPrefeitura && (
                          <button
                            type="button"
                            onClick={() => {
                              onInscricaoChange(formatInscricaoInput(im.cadastroPrefeitura));
                              onConsultar(im.cadastroPrefeitura);
                            }}
                            className="rounded border border-[var(--border)] bg-[var(--surface-raised)] px-2 py-0.5 text-[11px] font-medium text-[var(--blue)] hover:bg-[var(--blue-bg)]"
                          >
                            Consultar
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {titulares.length > 0 && (
              <section className="overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--surface)]">
                <div className="flex items-center justify-between border-b border-[var(--border)] bg-[var(--surface-raised)] px-4 py-2.5">
                  <p className="text-[12px] font-medium text-[var(--text)]">
                    Outros CNPJs / CPFs cadastrados em Florianópolis (consulta pública exige Inscrição Imobiliária acima)
                  </p>
                </div>
                <div className="divide-y divide-[var(--border)]">
                  {titulares.map((t, idx) => (
                    <div
                      key={`${t.documento}-${idx}`}
                      className="flex flex-col justify-between gap-1 px-4 py-2.5 text-[12px] sm:flex-row sm:items-center"
                    >
                      <span className="font-medium text-[var(--text)]">{t.titular}</span>
                      <span className="font-mono tabular-nums text-[var(--muted)]">
                        {t.documento}
                      </span>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
