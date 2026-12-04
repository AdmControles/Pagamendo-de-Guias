import { useMemo, useState } from 'react';
import {
  AlertCircle,
  Check,
  ChevronDown,
  ChevronUp,
  Copy,
} from 'lucide-react';
import type { ImovelPlanilha, TitularVinculado } from '../data/cities.ts';
import type {
  ConsultaGuiaResponse,
  EmissaoGuiaResponse,
  LancamentoItem,
} from '../types/tributos.ts';
import { formatBRL, formatCpfCnpj, formatDateBR } from '../utils/formatters.ts';
import {
  BoletosChecklistSection,
  type BoletoEmissaoResult,
  type BoletoOptionItem,
} from './BoletosChecklistSection.tsx';

interface FloripaWorkspaceViewProps {
  loading: boolean;
  error: string | null;
  data: ConsultaGuiaResponse | null;
  titulares: TitularVinculado[];
  imoveis?: ImovelPlanilha[];
  onRetry: () => void;
}

async function emitFloripaIndividual(
  data: ConsultaGuiaResponse,
  item: LancamentoItem,
): Promise<BoletoEmissaoResult> {
  if (!item.convenioId) {
    throw new Error(`Convênio de emissão não configurado para ${item.abreviatura}.`);
  }
  const response = await fetch('/api/emitir-guia', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      token: data.sessionToken,
      debitoId: item.id,
      idConvenio: item.convenioId,
      idContribuinte: data.imovel.idContribuinte,
    }),
  });
  const payload = (await response.json()) as EmissaoGuiaResponse & { error?: string };
  if (!response.ok) {
    throw new Error(payload.error || 'Não foi possível emitir o boleto oficial.');
  }
  return {
    pdfProxyUrl: payload.pdfProxyUrl ?? null,
    fallbackUrl: payload.urlDocumento ?? null,
    linhaDigitavel: payload.representacaoNumerica ?? null,
    qrCodePix: payload.qrCodePix ?? null,
  };
}

async function emitFloripaUnificada(data: ConsultaGuiaResponse): Promise<BoletoEmissaoResult> {
  if (!data.guiaIptu || !data.guiaTcrs || !data.unificadaConvenioId) {
    throw new Error('Guia unificada indisponível para estes lançamentos.');
  }
  const response = await fetch('/api/emitir-guia-unificada', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      token: data.sessionToken,
      idsDebitos: [data.guiaIptu.id, data.guiaTcrs.id],
      idConvenio: data.unificadaConvenioId,
      idContribuinte: data.imovel.idContribuinte,
    }),
  });
  const payload = (await response.json()) as EmissaoGuiaResponse & { error?: string };
  if (!response.ok) {
    throw new Error(payload.error || 'Não foi possível emitir a guia unificada oficial.');
  }
  return {
    pdfProxyUrl: payload.pdfProxyUrl ?? null,
    fallbackUrl: payload.urlDocumento ?? null,
    linhaDigitavel: payload.representacaoNumerica ?? null,
    qrCodePix: payload.qrCodePix ?? null,
  };
}

export function FloripaWorkspaceView({
  loading,
  error,
  data,
  titulares,
  imoveis = [],
  onRetry,
}: FloripaWorkspaceViewProps) {
  const [expanded, setExpanded] = useState(false);
  const [copiedTotal, setCopiedTotal] = useState(false);

  async function handleCopyTotal() {
    if (!data) return;
    try {
      await navigator.clipboard.writeText(formatBRL(data.valorTotal));
      setCopiedTotal(true);
      window.setTimeout(() => setCopiedTotal(false), 1800);
    } catch {
      // Clipboard blocked in restricted frames
    }
  }

  const boletoOptions = useMemo<BoletoOptionItem[]>(() => {
    if (!data) return [];
    const list: BoletoOptionItem[] = [];

    if (data.guiaIptu) {
      const item = data.guiaIptu;
      list.push({
        key: `floripa-iptu-${item.id}`,
        categoria: 'IPTU',
        titulo: `IPTU — ${item.parcela}`,
        detalhe: `${item.descricaoCredito} · Venc. ${formatDateBR(item.dataVencimento)}`,
        valor: item.valorFinal,
        filename: `florianopolis-iptu-${item.ano}.pdf`,
        onEmitir: () => emitFloripaIndividual(data, item),
      });
    }

    if (data.guiaTcrs) {
      const item = data.guiaTcrs;
      list.push({
        key: `floripa-tcrs-${item.id}`,
        categoria: 'Taxas',
        titulo: `Taxas (TCRS) — ${item.parcela}`,
        detalhe: `${item.descricaoCredito} · Venc. ${formatDateBR(item.dataVencimento)}`,
        valor: item.valorFinal,
        filename: `florianopolis-taxas-tcrs-${item.ano}.pdf`,
        onEmitir: () => emitFloripaIndividual(data, item),
      });
    }

    if (data.guiaIptu && data.guiaTcrs && data.unificadaConvenioId) {
      const vencUnif = formatDateBR(data.guiaIptu.dataVencimento);
      list.push({
        key: `floripa-unificada-${data.guiaIptu.id}-${data.guiaTcrs.id}`,
        categoria: 'Unificado',
        titulo: 'Boleto Unificado (IPTU + Taxas)',
        detalhe: `Guia conjunta IPTU + TCRS · Venc. ${vencUnif}`,
        valor: data.valorTotal,
        filename: `florianopolis-unificado-iptu-taxas-${data.guiaIptu.ano}.pdf`,
        onEmitir: () => emitFloripaUnificada(data),
      });
    }

    return list;
  }, [data]);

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

    return (
      <div className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-5 space-y-3">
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
            <p className="mt-0.5 font-mono tabular-nums text-[var(--emerald)]">
              {item.valorDesconto > 0 ? `- ${formatBRL(item.valorDesconto)}` : '—'}
            </p>
          </div>
          <div>
            <p className="text-[var(--muted)]">Valor Final</p>
            <p className="mt-0.5 font-mono font-semibold tabular-nums text-[var(--text)]">
              {formatBRL(item.valorFinal)}
            </p>
          </div>
        </div>

        <div className="border-t border-[var(--border)] pt-2.5 text-[11px] text-[var(--muted)]">
          {item.parcela} · Vencimento{' '}
          <span className="font-mono tabular-nums text-[var(--text)]">
            {formatDateBR(item.dataVencimento)}
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className="portal-scroll-panel h-full overflow-y-auto p-5 sm:p-8">
      <div className="mx-auto max-w-[920px] space-y-5">
        {/* Cabeçalho limpo sem filtros */}
        <div className="border-b border-[var(--border)] pb-5">
          <div className="space-y-1">
            <p className="text-[12px] text-[var(--muted)]">
              Santa Catarina · Guias em aberto
            </p>
            <h1 className="text-[22px] font-semibold tracking-tight text-[var(--text)]">
              Florianópolis/SC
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
        </div>

        {/* Erro */}
        {error && (
          <div
            role="alert"
            className="flex flex-col justify-between gap-3 rounded-lg border border-[var(--border)] bg-[var(--surface)] p-4 text-[var(--text)] sm:flex-row sm:items-center"
          >
            <div className="flex items-start gap-2.5">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[var(--danger)]" />
              <div className="space-y-0.5">
                <p className="text-[13px] font-medium">Não foi possível consultar Florianópolis</p>
                <p className="text-[12px] text-[var(--muted)]">{error}</p>
              </div>
            </div>
            <button
              type="button"
              onClick={onRetry}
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

        {/* Card Principal (padrão visual unificado) */}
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
                      ? 'Sem guias em aberto'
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

            {/* Rodapé cadastral + ações */}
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

        {/* Listinha de boletos logo abaixo do card principal */}
        {!loading && data && (
          <BoletosChecklistSection key={data.inscricaoConsultada} items={boletoOptions} />
        )}

        {/* Detalhes e cadastros abaixo apenas quando clicado em Expandir */}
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
                    Imóveis cadastrados em Florianópolis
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
                      <span className="font-mono tabular-nums text-[var(--muted)] shrink-0">
                        {im.cadastroPrefeitura || '—'}
                      </span>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {titulares.length > 0 && (
              <section className="overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--surface)]">
                <div className="flex items-center justify-between border-b border-[var(--border)] bg-[var(--surface-raised)] px-4 py-2.5">
                  <p className="text-[12px] font-medium text-[var(--text)]">
                    CNPJs / CPFs vinculados em Florianópolis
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
