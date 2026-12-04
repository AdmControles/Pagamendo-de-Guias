import { useMemo, useState } from 'react';
import {
  AlertCircle,
  Check,
  ChevronDown,
  ChevronUp,
  Copy,
  ExternalLink,
} from 'lucide-react';
import type { CityEntry } from '../data/cities.ts';
import type {
  ConsultaMunicipioResponse,
  EmissaoMunicipioBoletoResponse,
  GuiaMunicipioItem,
} from '../types/tributos.ts';
import { formatBRL } from '../utils/formatters.ts';
import {
  BoletosChecklistSection,
  type BoletoEmissaoResult,
  type BoletoOptionItem,
} from './BoletosChecklistSection.tsx';

interface PortalMunicipioWorkspaceViewProps {
  city: CityEntry;
  liveData: ConsultaMunicipioResponse | null;
  loading: boolean;
  error: string | null;
  onRetry: () => void;
}

async function emitMunicipalBoleto(
  cityId: string,
  guia: GuiaMunicipioItem,
  fallbackCadastro: string,
): Promise<BoletoEmissaoResult> {
  const cadastro = guia.cadastro || fallbackCadastro;
  const response = await fetch('/api/emitir-boleto-municipio', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      cityId,
      cadastro,
      idDebito: guia.idDebito,
      guiaRecolhimento: guia.guiaRecolhimento,
    }),
  });

  const payload = (await response.json()) as EmissaoMunicipioBoletoResponse & { error?: string };
  if (!response.ok) {
    throw new Error(payload.error || 'Não foi possível gerar o boleto PDF oficial.');
  }

  return {
    pdfProxyUrl: payload.pdfProxyUrl ?? null,
    fallbackUrl: payload.urlImpressao ?? null,
    linhaDigitavel: payload.linhaDigitavel ?? null,
    qrCodePix: payload.qrCodePix ?? null,
  };
}

export function PortalMunicipioWorkspaceView({
  city,
  liveData,
  loading,
  error,
  onRetry,
}: PortalMunicipioWorkspaceViewProps) {
  const [expanded, setExpanded] = useState(false);
  const [copiedTotal, setCopiedTotal] = useState(false);

  const guias = useMemo(() => liveData?.guias ?? [], [liveData]);

  const iptuGuias = useMemo(
    () =>
      guias.filter(
        (g) => (g.categoria || (/\biptu\b/i.test(g.tributo) ? 'IPTU' : 'Taxas')) === 'IPTU',
      ),
    [guias],
  );
  const taxasGuias = useMemo(
    () =>
      guias.filter(
        (g) => (g.categoria || (/\biptu\b/i.test(g.tributo) ? 'IPTU' : 'Taxas')) === 'Taxas',
      ),
    [guias],
  );

  const valorIptu =
    Math.round(iptuGuias.reduce((acc, g) => acc + g.valor, 0) * 100) / 100;
  const valorTaxas =
    Math.round(taxasGuias.reduce((acc, g) => acc + g.valor, 0) * 100) / 100;

  const totalOriginal =
    Math.round(guias.reduce((acc, g) => acc + (g.valorLancado ?? g.valor), 0) * 100) / 100;
  const totalEncargos =
    Math.round(
      guias.reduce((acc, g) => acc + Math.max(0, g.jurosMultaCorrecao ?? 0), 0) * 100,
    ) / 100;
  const totalMulta =
    Math.round(guias.reduce((acc, g) => acc + Math.max(0, g.valorMulta ?? 0), 0) * 100) / 100;
  const totalJurosCorrecao =
    Math.round(Math.max(0, totalEncargos - totalMulta) * 100) / 100;
  const hasAtraso = totalEncargos > 0;

  async function handleCopyTotal() {
    if (!liveData) return;
    try {
      await navigator.clipboard.writeText(formatBRL(liveData.valorAPagar));
      setCopiedTotal(true);
      window.setTimeout(() => setCopiedTotal(false), 1800);
    } catch {
      // Clipboard blocked in restricted frames
    }
  }

  const boletoOptions = useMemo<BoletoOptionItem[]>(() => {
    if (!liveData || guias.length === 0) return [];

    // Ordena separando IPTU primeiro e Taxas depois para clareza na lista
    const ordered = [...iptuGuias, ...taxasGuias];
    const fallbackCad = liveData.cadastroRetornado || city.inscricaoPadrao || '';

    return ordered.map((guia, idx) => {
      const cat: 'IPTU' | 'Taxas' =
        guia.categoria || (/\biptu\b/i.test(guia.tributo) ? 'IPTU' : 'Taxas');
      const cadLabel = guia.cadastro || fallbackCad || '—';
      const atrasoTag =
        guia.jurosMultaCorrecao && guia.jurosMultaCorrecao > 0 ? ' · Em atraso' : '';

      return {
        key: `${city.id}-${guia.idDebito || guia.guiaRecolhimento || idx}-${cadLabel}`,
        categoria: cat,
        titulo: `${cat} — ${guia.tributo}`,
        detalhe: `Cad. ${cadLabel} · ${guia.parcela} · Venc. ${guia.vencimento}${atrasoTag}`,
        valor: guia.valor,
        filename: `${city.id}-${cat.toLowerCase()}-cad-${cadLabel}.pdf`,
        onEmitir: () => {
          if (!guia.podeEmitirBoleto) {
            return Promise.resolve({
              pdfProxyUrl: null,
              fallbackUrl: liveData.portalUrl,
            });
          }
          return emitMunicipalBoleto(city.id, guia, fallbackCad);
        },
      };
    });
  }, [city.id, city.inscricaoPadrao, guias, iptuGuias, liveData, taxasGuias]);

  function renderExpandedGuiaCard(guia: GuiaMunicipioItem, idx: number) {
    const cat = guia.categoria || (/\biptu\b/i.test(guia.tributo) ? 'IPTU' : 'Taxas');
    const originalVal = guia.valorLancado ?? guia.valor;
    const encargosVal = Math.max(0, guia.jurosMultaCorrecao ?? 0);
    const multaVal = Math.max(0, guia.valorMulta ?? 0);
    const jurosCorrVal = Math.max(0, encargosVal - multaVal);
    const descontoVal = Math.max(0, guia.valorDesconto ?? 0);

    return (
      <div
        key={`${guia.cadastro || 'g'}-${guia.guiaRecolhimento || idx}-${idx}`}
        className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-5 space-y-3"
      >
        <div className="flex items-baseline justify-between gap-2">
          <div className="min-w-0">
            <p className="text-[13px] font-semibold text-[var(--text)]">
              {cat} · {guia.tributo}
            </p>
            <p className="truncate text-[12px] text-[var(--muted)]">
              Cad. {guia.cadastro || liveData?.cadastroRetornado || '—'} ·{' '}
              {guia.contribuinte || liveData?.contribuinte || '—'}
            </p>
          </div>
          <span className="font-mono text-[12px] tabular-nums text-[var(--muted)] shrink-0">
            {guia.exercicio || '—'}
          </span>
        </div>

        <div className="grid grid-cols-3 gap-3 border-t border-[var(--border)] pt-3 text-[12px]">
          <div>
            <p className="text-[var(--muted)]">Original (1ª data)</p>
            <p className="mt-0.5 font-mono tabular-nums text-[var(--text)]">
              {formatBRL(originalVal)}
            </p>
          </div>
          <div>
            <p className="text-[var(--muted)]">
              {encargosVal > 0 ? 'Multa + Juros' : 'Desconto'}
            </p>
            {encargosVal > 0 ? (
              <p className="mt-0.5 font-mono tabular-nums text-[var(--orange)]">
                + {formatBRL(encargosVal)}
              </p>
            ) : (
              <p className="mt-0.5 font-mono tabular-nums text-[var(--emerald)]">
                {descontoVal > 0 ? `- ${formatBRL(descontoVal)}` : '—'}
              </p>
            )}
          </div>
          <div>
            <p className="text-[var(--muted)]">Valor Atual</p>
            <p className="mt-0.5 font-mono font-semibold tabular-nums text-[var(--text)]">
              {formatBRL(guia.valor)}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border)] pt-2.5 text-[11px] text-[var(--muted)]">
          <span>
            {guia.parcela} · Venc.{' '}
            <span className="font-mono tabular-nums text-[var(--text)]">{guia.vencimento}</span>
          </span>
          {encargosVal > 0 ? (
            <span className="text-[var(--emerald)]">
              Economia na 1ª data:{' '}
              <strong className="font-mono tabular-nums">{formatBRL(encargosVal)}</strong>
              {multaVal > 0
                ? ` (Multa ${formatBRL(multaVal)} + Juros ${formatBRL(jurosCorrVal)})`
                : ''}
            </span>
          ) : (
            <span>{guia.situacao}</span>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="portal-scroll-panel h-full overflow-y-auto p-5 sm:p-8">
      <div className="mx-auto max-w-[920px] space-y-5">
        {/* Cabeçalho simples e idêntico ao padrão de Florianópolis */}
        <div className="border-b border-[var(--border)] pb-5">
          <div className="space-y-1">
            <p className="text-[12px] text-[var(--muted)]">
              {city.uf} · {hasAtraso ? 'Dívida antiga em atraso' : 'Guias em aberto'}
            </p>
            <h1 className="text-[22px] font-semibold tracking-tight text-[var(--text)]">
              {city.nome}/{city.uf}
            </h1>
            {liveData && liveData.valorAPagar > 0 && liveData.contribuinte && (
              <p className="text-[13px] text-[var(--muted)]">
                Titular:{' '}
                <span className="font-medium text-[var(--text)]">{liveData.contribuinte}</span>
              </p>
            )}
          </div>
        </div>

        {/* Erro */}
        {error && (
          <div
            role="alert"
            className="flex flex-col justify-between gap-3 rounded-lg border border-[var(--border)] bg-[var(--surface)] p-4 sm:flex-row sm:items-center"
          >
            <div className="flex items-start gap-2.5">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[var(--danger)]" />
              <div className="space-y-0.5">
                <p className="text-[13px] font-medium text-[var(--text)]">
                  Não foi possível consultar {city.nome}/{city.uf}
                </p>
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
        {loading && !liveData && (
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

        {/* Card Principal (mesmo formato visual de Florianópolis: Total | IPTU | Taxas) */}
        {liveData && (
          <section
            aria-label="Resumo da guia"
            className="overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--surface)]"
          >
            <div className="p-6">
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
                {/* Total */}
                <div className="space-y-1">
                  <p className="text-[12px] text-[var(--muted)]">Valor Total</p>
                  <p className="font-mono text-[28px] font-semibold leading-tight tracking-tight tabular-nums text-[var(--text)]">
                    {formatBRL(liveData.valorAPagar)}
                  </p>
                  <p className="text-[12px] text-[var(--muted)]">
                    {liveData.qtdGuias}{' '}
                    {liveData.qtdGuias === 1 ? 'guia em aberto' : 'guias em aberto'}
                  </p>
                </div>

                {/* IPTU */}
                <div className="space-y-1 sm:border-l sm:border-[var(--border)] sm:pl-6">
                  <p className="text-[12px] text-[var(--muted)]">IPTU</p>
                  <p className="font-mono text-[22px] font-medium leading-tight tabular-nums text-[var(--text)]">
                    {iptuGuias.length > 0 ? formatBRL(valorIptu) : '—'}
                  </p>
                  <p className="text-[12px] text-[var(--muted)]">
                    {iptuGuias.length > 0
                      ? `${iptuGuias.length} ${iptuGuias.length === 1 ? 'guia' : 'guias'} · Venc. ${iptuGuias[0].vencimento}`
                      : 'Sem débito em aberto'}
                  </p>
                </div>

                {/* Taxas */}
                <div className="space-y-1 sm:border-l sm:border-[var(--border)] sm:pl-6">
                  <p className="text-[12px] text-[var(--muted)]">Taxas</p>
                  <p className="font-mono text-[22px] font-medium leading-tight tabular-nums text-[var(--text)]">
                    {taxasGuias.length > 0 ? formatBRL(valorTaxas) : '—'}
                  </p>
                  <p className="text-[12px] text-[var(--muted)]">
                    {taxasGuias.length > 0
                      ? `${taxasGuias.length} ${taxasGuias.length === 1 ? 'guia' : 'guias'} · Venc. ${taxasGuias[0].vencimento}`
                      : 'Sem débito em aberto'}
                  </p>
                </div>
              </div>
            </div>

            {/* Faixa clara de comparativo quando houver atraso (ex: Paranaguá) */}
            {hasAtraso && (
              <div className="grid grid-cols-1 gap-4 border-t border-[var(--border)] px-6 py-4 sm:grid-cols-3">
                <div className="space-y-0.5">
                  <p className="text-[11px] text-[var(--muted)]">
                    Se pagasse na 1ª data (Original)
                  </p>
                  <p className="font-mono text-[15px] font-medium tabular-nums text-[var(--text)]">
                    {formatBRL(totalOriginal)}
                  </p>
                </div>
                <div className="space-y-0.5 sm:border-l sm:border-[var(--border)] sm:pl-6">
                  <p className="text-[11px] text-[var(--muted)]">Multa e juros por atraso</p>
                  <p className="font-mono text-[15px] font-medium tabular-nums text-[var(--orange)]">
                    + {formatBRL(totalEncargos)}
                  </p>
                </div>
                <div className="space-y-0.5 sm:border-l sm:border-[var(--border)] sm:pl-6">
                  <p className="text-[11px] text-[var(--muted)]">
                    Iria economizar na 1ª data
                  </p>
                  <p className="font-mono text-[15px] font-semibold tabular-nums text-[var(--emerald)]">
                    {formatBRL(totalEncargos)}
                  </p>
                  {totalMulta > 0 && (
                    <p className="font-mono text-[11px] tabular-nums text-[var(--muted)]">
                      Multa {formatBRL(totalMulta)} + Juros {formatBRL(totalJurosCorrecao)}
                    </p>
                  )}
                </div>
              </div>
            )}

            {/* Rodapé cadastral + Copiar total + Expandir/Minimizar */}
            <div className="flex flex-col justify-between gap-4 border-t border-[var(--border)] bg-[var(--surface-raised)]/60 px-6 py-4 sm:flex-row sm:items-end">
              <div className="space-y-0.5 text-[12px] leading-relaxed text-[var(--muted)]">
                {liveData.endereco && <p className="text-[var(--text)]">{liveData.endereco}</p>}
                <p>
                  Cadastros:{' '}
                  <span className="font-mono tabular-nums text-[var(--text)]">
                    {liveData.cadastroRetornado || liveData.identificadorConsultado}
                  </span>
                </p>
                {liveData.contribuinte && (
                  <p>
                    Contribuinte:{' '}
                    <span className="text-[var(--text)]">{liveData.contribuinte}</span>
                  </p>
                )}
                <p>{liveData.sistema}</p>
              </div>

              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <a
                  href={liveData.portalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-8 items-center gap-1.5 rounded-md border border-[var(--border)] bg-[var(--surface)] px-3 text-[12px] text-[var(--muted)] transition-colors hover:bg-[var(--surface-hover)] hover:text-[var(--text)] whitespace-nowrap shrink-0"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  <span>Portal</span>
                </a>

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

        {/* Listinha de boletos para baixar logo abaixo */}
        {liveData && boletoOptions.length > 0 && (
          <BoletosChecklistSection key={city.id} items={boletoOptions} />
        )}

        {/* Conteúdo expandido no mesmo formato de Florianópolis */}
        {liveData && expanded && (
          <div className="space-y-4">
            {guias.length > 0 && (
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {[...iptuGuias, ...taxasGuias].map((guia, idx) =>
                  renderExpandedGuiaCard(guia, idx),
                )}
              </div>
            )}

            {city.imoveis.length > 0 && (
              <section className="overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--surface)]">
                <div className="flex items-center justify-between border-b border-[var(--border)] bg-[var(--surface-raised)] px-4 py-2.5">
                  <p className="text-[12px] font-medium text-[var(--text)]">
                    Imóveis cadastrados em {city.nome}/{city.uf}
                  </p>
                  <span className="font-mono text-[11px] tabular-nums text-[var(--muted)]">
                    {city.imoveis.length} {city.imoveis.length === 1 ? 'imóvel' : 'imóveis'}
                  </span>
                </div>
                <div className="max-h-64 divide-y divide-[var(--border)] overflow-y-auto">
                  {city.imoveis.map((im, idx) => (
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

            {city.titulares.length > 0 && (
              <section className="overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--surface)]">
                <div className="flex items-center justify-between border-b border-[var(--border)] bg-[var(--surface-raised)] px-4 py-2.5">
                  <p className="text-[12px] font-medium text-[var(--text)]">
                    CNPJs / CPFs vinculados em {city.nome}/{city.uf}
                  </p>
                </div>
                <div className="divide-y divide-[var(--border)]">
                  {city.titulares.map((t, idx) => (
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
