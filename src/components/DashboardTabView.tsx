import { useMemo, useState } from 'react';
import { AlertCircle, RefreshCw, X } from 'lucide-react';
import type { CityEntry } from '../data/cities.ts';
import type { ConsultaGuiaResponse, LancamentoItem } from '../types/tributos.ts';
import { formatBRL, formatCpfCnpj, formatDateBR } from '../utils/formatters.ts';

type GuideStatusFilter = 'ABERTAS' | 'PAGAS';

interface DashboardTabViewProps {
  cities: CityEntry[];
  selectedCity: CityEntry | null;
  onSelectCity: (cityId: string | null) => void;
  data: ConsultaGuiaResponse | null;
  loading: boolean;
  error: string | null;
  onRefresh: () => void;
}

const MONTH_SHORT = [
  'Jan',
  'Fev',
  'Mar',
  'Abr',
  'Mai',
  'Jun',
  'Jul',
  'Ago',
  'Set',
  'Out',
  'Nov',
  'Dez',
];

interface MonthExecutivePoint {
  monthIndex: number;
  label: string;
  valorPago: number;
  valorSemDesconto: number;
  economia: number;
  detalhes: string[];
}

interface CityExecutiveRow {
  id: string;
  nomeUf: string;
  titular: string | null;
  qtdGuias: number;
  status: 'ATIVA' | 'SEM_GUIAS';
  valorPago: number;
  valorSemDesconto: number;
  economia: number;
  economiaPct: number;
}

function getMonthIndex(isoDate: string): number {
  const parts = isoDate.split('-');
  if (parts.length < 2) return 0;
  const m = Number.parseInt(parts[1], 10);
  return Number.isNaN(m) || m < 1 || m > 12 ? 0 : m - 1;
}

export function DashboardTabView({
  cities,
  selectedCity,
  onSelectCity,
  data,
  loading,
  error,
  onRefresh,
}: DashboardTabViewProps) {
  const [guideStatus, setGuideStatus] = useState<GuideStatusFilter>('ABERTAS');
  const [hoveredMonth, setHoveredMonth] = useState<number | null>(null);
  const [cityFilterMode, setCityFilterMode] = useState<'COM_GUIAS' | 'TODAS'>('COM_GUIAS');
  const [citySearch, setCitySearch] = useState('');

  const executive = useMemo(() => {
    const months: MonthExecutivePoint[] = MONTH_SHORT.map((label, idx) => ({
      monthIndex: idx,
      label,
      valorPago: 0,
      valorSemDesconto: 0,
      economia: 0,
      detalhes: [],
    }));

    const floripaOpenGuides: LancamentoItem[] =
      guideStatus === 'ABERTAS' && data
        ? [data.guiaIptu, data.guiaTcrs].filter((g): g is LancamentoItem => g !== null)
        : [];

    const floripaTotals = floripaOpenGuides.reduce(
      (acc, g) => {
        const eco = Math.max(0, g.valorDesconto);
        const cheio = g.valorLancado > 0 ? g.valorLancado : g.valorFinal + eco;
        return {
          valorPago: acc.valorPago + g.valorFinal,
          valorSemDesconto: acc.valorSemDesconto + cheio,
          economia: acc.economia + eco,
        };
      },
      { valorPago: 0, valorSemDesconto: 0, economia: 0 },
    );

    const floripaPago = Math.round(floripaTotals.valorPago * 100) / 100;
    const floripaCheio = Math.round(floripaTotals.valorSemDesconto * 100) / 100;
    const floripaEco = Math.round(floripaTotals.economia * 100) / 100;
    const floripaEcoPct =
      floripaCheio > 0 ? Math.round((floripaEco / floripaCheio) * 1000) / 10 : 0;

    // Guias consideradas para o escopo ativo (cidade selecionada ou consolidado com valor)
    const scopedGuides: LancamentoItem[] =
      selectedCity === null
        ? floripaOpenGuides
        : selectedCity.id === 'florianopolis'
          ? floripaOpenGuides
          : [];

    let totalPago = 0;
    let totalSemDesconto = 0;
    let totalEconomizado = 0;

    for (const guide of scopedGuides) {
      const idx = getMonthIndex(guide.dataVencimento);
      const eco = Math.max(0, guide.valorDesconto);
      const cheio = guide.valorLancado > 0 ? guide.valorLancado : guide.valorFinal + eco;

      months[idx].valorPago = Math.round((months[idx].valorPago + guide.valorFinal) * 100) / 100;
      months[idx].valorSemDesconto =
        Math.round((months[idx].valorSemDesconto + cheio) * 100) / 100;
      months[idx].economia = Math.round((months[idx].economia + eco) * 100) / 100;
      months[idx].detalhes.push(
        `Florianópolis/SC · ${guide.abreviatura} (${guide.parcela})`,
      );

      totalPago += guide.valorFinal;
      totalSemDesconto += cheio;
      totalEconomizado += eco;
    }

    totalPago = Math.round(totalPago * 100) / 100;
    totalSemDesconto = Math.round(totalSemDesconto * 100) / 100;
    totalEconomizado = Math.round(totalEconomizado * 100) / 100;
    const economiaPct =
      totalSemDesconto > 0 ? Math.round((totalEconomizado / totalSemDesconto) * 1000) / 10 : 0;

    const maxMonthAxis = Math.max(
      1,
      ...months.map((m) => Math.max(m.valorPago, m.valorSemDesconto, m.economia)),
    );

    const cityRows: CityExecutiveRow[] = cities.map((city) => {
      if (
        city.id === 'florianopolis' &&
        guideStatus === 'ABERTAS' &&
        data &&
        floripaOpenGuides.length > 0
      ) {
        return {
          id: city.id,
          nomeUf: `${city.nome}/${city.uf}`,
          titular: floripaPago > 0 ? data.imovel.nomeContribuinte || null : null,
          qtdGuias: floripaOpenGuides.length,
          status: 'ATIVA',
          valorPago: floripaPago,
          valorSemDesconto: floripaCheio,
          economia: floripaEco,
          economiaPct: floripaEcoPct,
        };
      }
      return {
        id: city.id,
        nomeUf: `${city.nome}/${city.uf}`,
        titular: null,
        qtdGuias: 0,
        status: 'SEM_GUIAS',
        valorPago: 0,
        valorSemDesconto: 0,
        economia: 0,
        economiaPct: 0,
      };
    });

    const citiesWithGuides = cityRows.filter((c) => c.status === 'ATIVA').length;

    return {
      scopedGuides,
      months,
      maxMonthAxis,
      totalPago,
      totalSemDesconto,
      totalEconomizado,
      economiaPct,
      cityRows,
      citiesWithGuides,
      totalCities: cities.length,
    };
  }, [cities, data, guideStatus, selectedCity]);

  const filteredCityRows = useMemo(() => {
    const q = citySearch.trim().toLowerCase();
    return executive.cityRows.filter((row) => {
      if (selectedCity) return row.id === selectedCity.id;
      if (cityFilterMode === 'COM_GUIAS' && row.status !== 'ATIVA') return false;
      if (q && !`${row.nomeUf} ${row.titular ?? ''}`.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [executive.cityRows, cityFilterMode, citySearch, selectedCity]);

  const activeMonth = useMemo(() => {
    if (hoveredMonth !== null) return executive.months[hoveredMonth] ?? null;
    return executive.months.find((m) => m.valorPago > 0 || m.economia > 0) ?? executive.months[0];
  }, [executive.months, hoveredMonth]);

  const maxCityScale = Math.max(
    1,
    ...executive.cityRows.map((c) => Math.max(c.valorSemDesconto, c.valorPago, c.economia)),
  );

  const selectedTitular =
    selectedCity?.id === 'florianopolis' &&
    guideStatus === 'ABERTAS' &&
    data &&
    data.valorTotal > 0 &&
    data.imovel.nomeContribuinte
      ? `${data.imovel.nomeContribuinte} (${formatCpfCnpj(data.imovel.cpfCnpjContribuinte)})`
      : null;

  const isEmptySelection =
    guideStatus === 'PAGAS' || (selectedCity !== null && executive.scopedGuides.length === 0);

  return (
    <div className="h-full overflow-y-auto p-5 sm:p-8">
      <div className="mx-auto max-w-[1040px] space-y-6">
        {/* Cabeçalho alinhado ao esquema visual de Pagamento de Guias */}
        <div className="flex flex-col justify-between gap-4 border-b border-[var(--border)] pb-5 lg:flex-row lg:items-end">
          <div className="space-y-1">
            <p className="text-[12px] text-[var(--muted)]">
              {selectedCity
                ? `${selectedCity.nome}/${selectedCity.uf} · ${
                    guideStatus === 'ABERTAS' ? 'Guias em aberto' : 'Guias pagas'
                  }`
                : `Consolidado geral (${executive.citiesWithGuides} ${
                    executive.citiesWithGuides === 1 ? 'cidade com saldo' : 'cidades com saldo'
                  }) · ${guideStatus === 'ABERTAS' ? 'Guias em aberto' : 'Guias pagas'}`}
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <h1 className="text-[22px] font-semibold tracking-tight text-[var(--text)]">
                {selectedCity ? `${selectedCity.nome}/${selectedCity.uf}` : 'Dashboard Executivo'}
              </h1>
              {selectedCity && (
                <button
                  type="button"
                  onClick={() => onSelectCity(null)}
                  className="inline-flex h-7 items-center gap-1 rounded-md border border-[var(--border)] bg-[var(--surface)] px-2.5 text-[11px] font-medium text-[var(--muted)] transition-colors hover:bg-[var(--surface-hover)] hover:text-[var(--text)] whitespace-nowrap"
                >
                  <X className="h-3 w-3" />
                  <span>Ver consolidado</span>
                </button>
              )}
            </div>
            {selectedTitular && (
              <p className="text-[13px] text-[var(--muted)]">
                Titular: <span className="font-medium text-[var(--text)]">{selectedTitular}</span>
              </p>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {/* Seletor Guias em aberto / Guias pagas */}
            <div
              role="group"
              aria-label="Status das guias"
              className="inline-flex items-center gap-0.5 rounded-lg border border-[var(--border)] bg-[var(--surface)] p-0.5"
            >
              {(
                [
                  { id: 'ABERTAS', label: 'Guias em aberto' },
                  { id: 'PAGAS', label: 'Guias pagas' },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  aria-pressed={guideStatus === opt.id}
                  onClick={() => setGuideStatus(opt.id)}
                  className={`rounded-md px-3 py-1.5 text-[12px] font-medium transition-colors whitespace-nowrap shrink-0 ${
                    guideStatus === opt.id
                      ? 'bg-[var(--blue-bg)] text-[var(--blue)]'
                      : 'text-[var(--muted)] hover:text-[var(--text)]'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={onRefresh}
              disabled={loading}
              className="inline-flex h-9 items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3.5 text-[12px] font-medium text-[var(--text)] transition-colors hover:bg-[var(--surface-hover)] disabled:cursor-not-allowed disabled:opacity-60 whitespace-nowrap shrink-0"
            >
              <RefreshCw className={`h-3.5 w-3.5 text-[var(--muted)] ${loading ? 'animate-spin' : ''}`} />
              <span>{loading ? 'Atualizando...' : 'Atualizar'}</span>
            </button>
          </div>
        </div>

        {/* Seletor de cidade compacto no mobile */}
        <div className="md:hidden">
          <label htmlFor="mobile-dash-city" className="mb-1 block text-[11px] font-medium text-[var(--muted)]">
            Filtrar cidade
          </label>
          <select
            id="mobile-dash-city"
            value={selectedCity?.id ?? ''}
            onChange={(e) => onSelectCity(e.target.value || null)}
            className="h-9 w-full rounded-[7px] border border-[var(--border)] bg-[var(--surface)] px-3 text-[13px] text-[var(--text)] focus:border-[var(--blue)] focus:outline-none"
          >
            <option value="">Todas com valor (Consolidado)</option>
            {cities.map((c) => (
              <option key={c.id} value={c.id}>
                {c.nome}/{c.uf}
              </option>
            ))}
          </select>
        </div>

        {/* Erro */}
        {error && (
          <div
            role="alert"
            className="flex flex-col justify-between gap-3 rounded-lg border border-[var(--border)] bg-[var(--surface)] p-4 sm:flex-row sm:items-center"
          >
            <div className="flex items-start gap-2.5">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-400" />
              <div className="space-y-0.5">
                <p className="text-[13px] font-medium text-[var(--text)]">
                  Não foi possível atualizar os dados executivos
                </p>
                <p className="text-[12px] text-[var(--muted)]">{error}</p>
              </div>
            </div>
            <button
              type="button"
              onClick={onRefresh}
              className="h-8 rounded-md border border-[var(--border)] bg-[var(--surface-raised)] px-3 text-[12px] text-[var(--text)] hover:bg-[var(--surface-hover)] whitespace-nowrap shrink-0"
            >
              Tentar novamente
            </button>
          </div>
        )}

        {/* Loading */}
        {loading && !data && (
          <div className="space-y-5 animate-pulse">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[0, 1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="h-24 rounded-lg border border-[var(--border)] bg-[var(--surface)] p-5"
                />
              ))}
            </div>
            <div className="h-72 rounded-lg border border-[var(--border)] bg-[var(--surface)]" />
          </div>
        )}

        {/* Visão Executiva Direta */}
        {(!loading || data) && (
          <>
            {/* 4 KPIs Diretos */}
            <section
              aria-label="Resumo executivo de economia"
              className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
            >
              <div className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-5">
                <p className="text-[12px] text-[var(--muted)]">Quanto economizou</p>
                <p
                  className={`mt-1.5 font-mono text-[26px] font-semibold tabular-nums ${
                    executive.totalEconomizado > 0 ? 'text-[var(--emerald)]' : 'text-[var(--muted)]'
                  }`}
                >
                  {formatBRL(executive.totalEconomizado)}
                </p>
                <p className="mt-1 text-[11px] text-[var(--muted)]">
                  {guideStatus === 'PAGAS'
                    ? 'Em guias pagas registradas'
                    : 'Ganho no menor vencimento'}
                </p>
              </div>

              <div className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-5">
                <p className="text-[12px] text-[var(--muted)]">
                  {guideStatus === 'PAGAS' ? 'Valor Pago' : 'Valor Otimizado a Pagar'}
                </p>
                <p className="mt-1.5 font-mono text-[26px] font-semibold tabular-nums text-[var(--text)]">
                  {formatBRL(executive.totalPago)}
                </p>
                <p className="mt-1 font-mono text-[11px] tabular-nums text-[var(--muted)]">
                  Cheio sem desconto: {formatBRL(executive.totalSemDesconto)}
                </p>
              </div>

              <div className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-5">
                <p className="text-[12px] text-[var(--muted)]">Percentual Economizado</p>
                <p className="mt-1.5 font-mono text-[26px] font-semibold tabular-nums text-[var(--blue)]">
                  {String(executive.economiaPct).replace('.', ',')}%
                </p>
                <p className="mt-1 text-[11px] text-[var(--muted)]">
                  Sobre o total lançado do filtro
                </p>
              </div>

              <div className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-5">
                <p className="text-[12px] text-[var(--muted)]">Guias no Escopo</p>
                <p className="mt-1.5 font-mono text-[26px] font-semibold tabular-nums text-[var(--text)]">
                  {executive.scopedGuides.length}
                </p>
                <p className="mt-1 text-[11px] text-[var(--muted)]">
                  {selectedCity
                    ? `${selectedCity.nome}/${selectedCity.uf}`
                    : `${executive.citiesWithGuides} de ${executive.totalCities} cidades com saldo`}
                </p>
              </div>
            </section>

            {/* Aviso limpo quando não há guias no recorte selecionado */}
            {isEmptySelection ? (
              <section className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-8 text-center">
                <p className="text-[14px] font-medium text-[var(--text)]">
                  {guideStatus === 'PAGAS'
                    ? 'Nenhuma guia paga registrada até o momento.'
                    : 'Não há guias disponíveis.'}
                </p>
                <p className="mt-1 text-[12px] text-[var(--muted)]">
                  {guideStatus === 'PAGAS'
                    ? 'Selecione "Guias em aberto" para acompanhar a economia programada atual.'
                    : 'Clique novamente na cidade selecionada ou em "Ver consolidado" para retornar ao total geral.'}
                </p>
              </section>
            ) : (
              <>
                {/* Gráfico 1: Eixo por Mês */}
                <section
                  aria-label="Visão executiva por mês"
                  className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-6"
                >
                  <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-baseline">
                    <div>
                      <h2 className="text-[15px] font-semibold text-[var(--text)]">
                        Visão por Mês · {selectedCity ? `${selectedCity.nome}/${selectedCity.uf}` : 'Consolidado'}
                      </h2>
                      <p className="text-[12px] text-[var(--muted)]">
                        Valor otimizado e economia obtida por mês de vencimento.
                      </p>
                    </div>

                    {activeMonth && (
                      <div className="font-mono text-[12px] tabular-nums text-[var(--text)]">
                        {activeMonth.label}: Valor {formatBRL(activeMonth.valorPago)} · Economizou{' '}
                        <span className="text-[var(--emerald)]">{formatBRL(activeMonth.economia)}</span>
                      </div>
                    )}
                  </div>

                  <div className="mt-5">
                    <svg
                      viewBox="0 0 920 230"
                      className="h-56 w-full select-none"
                      role="img"
                      aria-label="Gráfico executivo mensal de valor e economia"
                    >
                      {[0, 0.25, 0.5, 0.75, 1].map((ratio) => {
                        const y = 185 - ratio * 155;
                        const val = Math.round(executive.maxMonthAxis * ratio);
                        return (
                          <g key={ratio}>
                            <line
                              x1="60"
                              y1={y}
                              x2="904"
                              y2={y}
                              stroke="var(--border)"
                              strokeDasharray={ratio === 0 ? undefined : '3 3'}
                              strokeWidth="1"
                            />
                            <text
                              x="52"
                              y={y + 4}
                              textAnchor="end"
                              fill="var(--muted)"
                              fontSize="10"
                              fontFamily="IBM Plex Mono, monospace"
                            >
                              {val >= 1000 ? `R$ ${(val / 1000).toFixed(1)}k` : `R$ ${val}`}
                            </text>
                          </g>
                        );
                      })}

                      {executive.months.map((m, idx) => {
                        const groupX = 72 + idx * 69;
                        const isHovered = hoveredMonth === idx;
                        const pagoH = (m.valorPago / executive.maxMonthAxis) * 155;
                        const ecoH = (m.economia / executive.maxMonthAxis) * 155;

                        return (
                          <g
                            key={m.label}
                            onMouseEnter={() => setHoveredMonth(idx)}
                            onClick={() => setHoveredMonth(idx)}
                            className="cursor-pointer"
                          >
                            <rect
                              x={groupX - 6}
                              y="18"
                              width="56"
                              height="176"
                              rx="4"
                              fill={isHovered ? 'var(--surface-hover)' : 'transparent'}
                            />

                            {m.valorPago > 0 && (
                              <rect
                                x={groupX + 2}
                                y={185 - pagoH}
                                width="18"
                                height={Math.max(3, pagoH)}
                                rx="2"
                                fill="var(--blue)"
                              />
                            )}

                            {m.economia > 0 && (
                              <rect
                                x={groupX + 24}
                                y={185 - ecoH}
                                width="18"
                                height={Math.max(3, ecoH)}
                                rx="2"
                                fill="var(--emerald)"
                              />
                            )}

                            <text
                              x={groupX + 22}
                              y="206"
                              textAnchor="middle"
                              fill={isHovered ? 'var(--text)' : 'var(--muted)'}
                              fontSize="11"
                              fontWeight={isHovered ? '600' : '400'}
                            >
                              {m.label}
                            </text>
                          </g>
                        );
                      })}
                    </svg>

                    <div className="mt-3 flex flex-col justify-between gap-2 border-t border-[var(--border)] pt-3 text-[12px] sm:flex-row sm:items-center">
                      <div className="flex items-center gap-5 text-[var(--muted)]">
                        <span className="inline-flex items-center gap-1.5">
                          <span className="h-2.5 w-2.5 rounded-xs bg-[var(--blue)]" />
                          <span>Valor Otimizado</span>
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <span className="h-2.5 w-2.5 rounded-xs bg-[var(--emerald)]" />
                          <span>Economia Obtida</span>
                        </span>
                      </div>

                      {activeMonth && (
                        <span className="text-[12px] text-[var(--muted)]">
                          {activeMonth.detalhes.length > 0
                            ? activeMonth.detalhes.join(' · ')
                            : `${activeMonth.label}: nenhum vencimento programado`}
                        </span>
                      )}
                    </div>
                  </div>
                </section>

                {/* Gráfico 2: Eixo por Cidade (ou detalhamento das guias da cidade selecionada) */}
                {selectedCity ? (
                  <section
                    aria-label="Detalhamento por guia da cidade"
                    className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-6"
                  >
                    <div className="flex flex-col justify-between gap-2 border-b border-[var(--border)] pb-4 sm:flex-row sm:items-center">
                      <div>
                        <h2 className="text-[15px] font-semibold text-[var(--text)]">
                          Composição · {selectedCity.nome}/{selectedCity.uf}
                        </h2>
                        <p className="text-[12px] text-[var(--muted)]">
                          Guias consideradas no cálculo de economia deste município.
                        </p>
                      </div>
                    </div>

                    <div className="mt-4 divide-y divide-[var(--border)]">
                      {executive.scopedGuides.map((g) => {
                        const cheio = g.valorLancado > 0 ? g.valorLancado : g.valorFinal + g.valorDesconto;
                        const pct = cheio > 0 ? Math.round((g.valorDesconto / cheio) * 1000) / 10 : 0;
                        const pagoBar = Math.round((g.valorFinal / Math.max(1, cheio)) * 100);
                        const ecoBar = Math.round((g.valorDesconto / Math.max(1, cheio)) * 100);

                        return (
                          <div
                            key={g.id}
                            className="grid grid-cols-1 items-center gap-3 py-3 sm:grid-cols-12"
                          >
                            <div className="sm:col-span-4">
                              <p className="text-[13px] font-medium text-[var(--text)]">
                                {g.abreviatura} · {g.parcela}
                              </p>
                              <p className="font-mono text-[11px] tabular-nums text-[var(--muted)]">
                                Vencimento: {formatDateBR(g.dataVencimento)}
                              </p>
                            </div>

                            <div className="sm:col-span-4">
                              <div className="flex h-2.5 w-full overflow-hidden rounded-sm bg-[var(--surface-raised)]">
                                <div
                                  className="h-full bg-[var(--blue)]"
                                  style={{ width: `${pagoBar}%` }}
                                />
                                <div
                                  className="h-full bg-[var(--emerald)]"
                                  style={{ width: `${ecoBar}%` }}
                                />
                              </div>
                            </div>

                            <div className="flex items-center justify-between gap-4 font-mono text-[12px] tabular-nums sm:col-span-4 sm:justify-end">
                              <div className="text-right">
                                <p className="text-[10px] text-[var(--muted)]">Valor</p>
                                <p className="text-[var(--text)]">{formatBRL(g.valorFinal)}</p>
                              </div>
                              <div className="text-right">
                                <p className="text-[10px] text-[var(--muted)]">Economizou</p>
                                <p
                                  className={
                                    g.valorDesconto > 0
                                      ? 'font-semibold text-[var(--emerald)]'
                                      : 'text-[var(--muted)]'
                                  }
                                >
                                  {formatBRL(g.valorDesconto)}
                                </p>
                              </div>
                              <div className="w-12 text-right">
                                <p className="text-[10px] text-[var(--muted)]">%</p>
                                <p className="text-[var(--text)]">
                                  {String(pct).replace('.', ',')}%
                                </p>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </section>
                ) : (
                  <section
                    aria-label="Visão executiva por cidade"
                    className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-6"
                  >
                    <div className="flex flex-col justify-between gap-3 border-b border-[var(--border)] pb-4 sm:flex-row sm:items-center">
                      <div>
                        <h2 className="text-[15px] font-semibold text-[var(--text)]">
                          Visão por Cidade · Quanto Economizou
                        </h2>
                        <p className="text-[12px] text-[var(--muted)]">
                          Clique em uma cidade na barra ao lado ou abaixo para detalhar.
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        <div className="inline-flex items-center gap-0.5 rounded-lg border border-[var(--border)] bg-[var(--surface-raised)] p-0.5">
                          <button
                            type="button"
                            onClick={() => setCityFilterMode('COM_GUIAS')}
                            className={`rounded-md px-2.5 py-1 text-[11px] font-medium transition-colors whitespace-nowrap shrink-0 ${
                              cityFilterMode === 'COM_GUIAS'
                                ? 'bg-[var(--blue-bg)] text-[var(--blue)]'
                                : 'text-[var(--muted)] hover:text-[var(--text)]'
                            }`}
                          >
                            Com saldo ({executive.citiesWithGuides})
                          </button>
                          <button
                            type="button"
                            onClick={() => setCityFilterMode('TODAS')}
                            className={`rounded-md px-2.5 py-1 text-[11px] font-medium transition-colors whitespace-nowrap shrink-0 ${
                              cityFilterMode === 'TODAS'
                                ? 'bg-[var(--blue-bg)] text-[var(--blue)]'
                                : 'text-[var(--muted)] hover:text-[var(--text)]'
                            }`}
                          >
                            Todas ({executive.totalCities})
                          </button>
                        </div>

                        <input
                          type="search"
                          value={citySearch}
                          onChange={(e) => setCitySearch(e.target.value)}
                          placeholder="Filtrar cidade..."
                          aria-label="Filtrar visão por cidade"
                          className="h-7 w-40 rounded-[7px] border border-[var(--border)] bg-[var(--surface-raised)] px-2.5 text-[12px] text-[var(--text)] placeholder:text-[var(--muted)] focus:border-[var(--blue)] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="mt-4 max-h-80 overflow-y-auto divide-y divide-[var(--border)]">
                      {filteredCityRows.length === 0 ? (
                        <p className="py-8 text-center text-[13px] text-[var(--muted)]">
                          Nenhuma cidade encontrada para os filtros aplicados.
                        </p>
                      ) : (
                        filteredCityRows.map((row) => {
                          const pagoPct = Math.round((row.valorPago / maxCityScale) * 100);
                          const ecoPct = Math.round((row.economia / maxCityScale) * 100);

                          return (
                            <button
                              key={row.id}
                              type="button"
                              onClick={() => onSelectCity(row.id)}
                              className="grid w-full grid-cols-1 items-center gap-3 px-2 py-3 text-left transition-colors hover:bg-[var(--surface-hover)] sm:grid-cols-12"
                            >
                              <div className="sm:col-span-4">
                                <p className="text-[13px] font-medium text-[var(--text)]">
                                  {row.nomeUf}
                                </p>
                                <p className="text-[11px] text-[var(--muted)]">
                                  {row.status === 'ATIVA'
                                    ? `${row.qtdGuias} ${row.qtdGuias === 1 ? 'guia' : 'guias'}${
                                        row.titular ? ` · Titular: ${row.titular}` : ''
                                      }`
                                    : 'Total: R$ 0,00 · 0 guias'}
                                </p>
                              </div>

                              <div className="sm:col-span-4">
                                {row.status === 'ATIVA' ? (
                                  <div className="flex h-2.5 w-full overflow-hidden rounded-sm bg-[var(--surface-raised)]">
                                    <div
                                      className="h-full bg-[var(--blue)]"
                                      style={{ width: `${pagoPct}%` }}
                                    />
                                    <div
                                      className="h-full bg-[var(--emerald)]"
                                      style={{ width: `${ecoPct}%` }}
                                    />
                                  </div>
                                ) : (
                                  <div className="h-2 w-full rounded-sm bg-[var(--surface-raised)]" />
                                )}
                              </div>

                              <div className="flex items-center justify-between gap-4 font-mono text-[12px] tabular-nums sm:col-span-4 sm:justify-end">
                                <div className="text-right">
                                  <p className="text-[10px] text-[var(--muted)]">Valor</p>
                                  <p className="text-[var(--text)]">{formatBRL(row.valorPago)}</p>
                                </div>
                                <div className="text-right">
                                  <p className="text-[10px] text-[var(--muted)]">Economizou</p>
                                  <p
                                    className={
                                      row.economia > 0
                                        ? 'font-semibold text-[var(--emerald)]'
                                        : 'text-[var(--muted)]'
                                    }
                                  >
                                    {formatBRL(row.economia)}
                                  </p>
                                </div>
                                <div className="w-12 text-right">
                                  <p className="text-[10px] text-[var(--muted)]">%</p>
                                  <p className="text-[var(--text)]">
                                    {String(row.economiaPct).replace('.', ',')}%
                                  </p>
                                </div>
                              </div>
                            </button>
                          );
                        })
                      )}
                    </div>
                  </section>
                )}
              </>
            )}
          </>
        )}
      </div>
    </div>
  );
}
