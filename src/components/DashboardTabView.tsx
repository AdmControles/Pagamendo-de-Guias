import { useMemo, useState } from 'react';
import { AlertCircle, RefreshCw, X } from 'lucide-react';
import type { CityEntry } from '../data/cities.ts';
import type {
  ConsultaGuiaResponse,
  ConsultaMunicipioResponse,
  LancamentoItem,
} from '../types/tributos.ts';
import { formatBRL, formatCpfCnpj, formatDateBR } from '../utils/formatters.ts';

type GuideStatusFilter = 'ABERTAS' | 'PAGAS';

interface DashboardTabViewProps {
  cities: CityEntry[];
  selectedCity: CityEntry | null;
  onSelectCity: (cityId: string | null) => void;
  data: ConsultaGuiaResponse | null;
  liveMunicipios?: Record<string, ConsultaMunicipioResponse | undefined>;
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
  valorOriginal: number;
  economia: number;
  encargosAtraso: number;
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
  valorOriginal: number;
  economia: number;
  economiaPct: number;
  encargosAtraso: number;
  valorMulta: number;
}

interface ExecutiveGuideItem {
  id: string;
  cityId: string;
  cityNomeUf: string;
  label: string;
  parcela: string;
  titular: string | null;
  dataVencimentoIso: string;
  dataVencimentoDisplay: string;
  valorFinal: number;
  valorSemDesconto: number;
  valorOriginal: number;
  valorDesconto: number;
  encargosAtraso: number;
  valorMulta: number;
}

function getMonthIndex(isoDate: string): number {
  const parts = isoDate.split('-');
  if (parts.length < 2) return 0;
  const m = Number.parseInt(parts[1], 10);
  return Number.isNaN(m) || m < 1 || m > 12 ? 0 : m - 1;
}

function parseDateBrToIso(dateBr: string): string {
  const m = dateBr.match(/^(\d{2})\/(\d{2})\/(\d{4})$/);
  if (!m) return '';
  return `${m[3]}-${m[2]}-${m[1]}`;
}

export function DashboardTabView({
  cities,
  selectedCity,
  onSelectCity,
  data,
  liveMunicipios = {},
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
      valorOriginal: 0,
      economia: 0,
      encargosAtraso: 0,
      detalhes: [],
    }));

    const guidesByCity = new Map<
      string,
      {
        guides: ExecutiveGuideItem[];
        titular: string | null;
        valorPago: number;
        valorSemDesconto: number;
        valorOriginal: number;
        economia: number;
        economiaPct: number;
        encargosAtraso: number;
        valorMulta: number;
      }
    >();

    if (guideStatus === 'ABERTAS') {
      const floripaOpenGuides: LancamentoItem[] = data
        ? [data.guiaIptu, data.guiaTcrs].filter((g): g is LancamentoItem => g !== null)
        : [];
      if (floripaOpenGuides.length > 0 && data) {
        const items: ExecutiveGuideItem[] = floripaOpenGuides.map((g) => {
          const eco = Math.max(0, g.valorDesconto);
          const cheio = g.valorLancado > 0 ? g.valorLancado : g.valorFinal + eco;
          return {
            id: `floripa-${g.id}`,
            cityId: 'florianopolis',
            cityNomeUf: 'Florianópolis/SC',
            label: g.abreviatura,
            parcela: g.parcela,
            titular: data.imovel.nomeContribuinte || null,
            dataVencimentoIso: g.dataVencimento,
            dataVencimentoDisplay: formatDateBR(g.dataVencimento),
            valorFinal: g.valorFinal,
            valorSemDesconto: cheio,
            valorOriginal: cheio,
            valorDesconto: eco,
            encargosAtraso: 0,
            valorMulta: 0,
          };
        });
        const vPago = Math.round(items.reduce((a, b) => a + b.valorFinal, 0) * 100) / 100;
        const vCheio = Math.round(items.reduce((a, b) => a + b.valorSemDesconto, 0) * 100) / 100;
        const vEco = Math.round(items.reduce((a, b) => a + b.valorDesconto, 0) * 100) / 100;
        guidesByCity.set('florianopolis', {
          guides: items,
          titular: data.imovel.nomeContribuinte || null,
          valorPago: vPago,
          valorSemDesconto: vCheio,
          valorOriginal: vCheio,
          economia: vEco,
          economiaPct: vCheio > 0 ? Math.round((vEco / vCheio) * 1000) / 10 : 0,
          encargosAtraso: 0,
          valorMulta: 0,
        });
      }

      for (const [cityId, res] of Object.entries(liveMunicipios)) {
        if (!res || res.status !== 'COM_GUIAS' || res.guias.length === 0) continue;
        const items: ExecutiveGuideItem[] = res.guias.map((g, idx) => {
          const eco = Math.max(0, g.valorDesconto ?? 0);
          const encargos = Math.max(0, g.jurosMultaCorrecao ?? 0);
          const multa = Math.max(0, g.valorMulta ?? 0);
          const original = g.valorLancado && g.valorLancado > 0 ? g.valorLancado : g.valor;
          const cheio = original > g.valor + eco ? original : g.valor + eco;
          const iso = g.vencimentoIso || parseDateBrToIso(g.vencimento);
          return {
            id: `${cityId}-${g.cadastro || 'g'}-${g.guiaRecolhimento || idx}-${idx}`,
            cityId,
            cityNomeUf: res.cityNomeUf,
            label: g.tributo,
            parcela: g.parcela,
            titular: g.contribuinte || res.contribuinte || null,
            dataVencimentoIso: iso,
            dataVencimentoDisplay: g.vencimento,
            valorFinal: g.valor,
            valorSemDesconto: cheio,
            valorOriginal: original,
            valorDesconto: eco,
            encargosAtraso: encargos,
            valorMulta: multa,
          };
        });
        const vPago = Math.round(items.reduce((a, b) => a + b.valorFinal, 0) * 100) / 100;
        const vCheio = Math.round(items.reduce((a, b) => a + b.valorSemDesconto, 0) * 100) / 100;
        const vOrig = Math.round(items.reduce((a, b) => a + b.valorOriginal, 0) * 100) / 100;
        const vEco = Math.round(items.reduce((a, b) => a + b.valorDesconto, 0) * 100) / 100;
        const vEnc = Math.round(items.reduce((a, b) => a + b.encargosAtraso, 0) * 100) / 100;
        const vMulta = Math.round(items.reduce((a, b) => a + b.valorMulta, 0) * 100) / 100;
        guidesByCity.set(cityId, {
          guides: items,
          titular: res.contribuinte || items[0]?.titular || null,
          valorPago: vPago,
          valorSemDesconto: vCheio,
          valorOriginal: vOrig,
          economia: vEco,
          economiaPct: vCheio > 0 ? Math.round((vEco / vCheio) * 1000) / 10 : 0,
          encargosAtraso: vEnc,
          valorMulta: vMulta,
        });
      }
    }

    // Guias consideradas para o escopo ativo (cidade selecionada ou consolidado com valor)
    const scopedGuides: ExecutiveGuideItem[] = selectedCity
      ? guidesByCity.get(selectedCity.id)?.guides ?? []
      : Array.from(guidesByCity.values()).flatMap((entry) => entry.guides);

    let totalPago = 0;
    let totalSemDesconto = 0;
    let totalOriginal = 0;
    let totalEconomizado = 0;
    let totalEncargos = 0;
    let totalMulta = 0;

    for (const guide of scopedGuides) {
      const idx = getMonthIndex(guide.dataVencimentoIso);
      months[idx].valorPago = Math.round((months[idx].valorPago + guide.valorFinal) * 100) / 100;
      months[idx].valorSemDesconto =
        Math.round((months[idx].valorSemDesconto + guide.valorSemDesconto) * 100) / 100;
      months[idx].valorOriginal =
        Math.round((months[idx].valorOriginal + guide.valorOriginal) * 100) / 100;
      months[idx].economia = Math.round((months[idx].economia + guide.valorDesconto) * 100) / 100;
      months[idx].encargosAtraso =
        Math.round((months[idx].encargosAtraso + guide.encargosAtraso) * 100) / 100;
      months[idx].detalhes.push(
        `${guide.cityNomeUf} · ${guide.label} (${guide.parcela})`,
      );

      totalPago += guide.valorFinal;
      totalSemDesconto += guide.valorSemDesconto;
      totalOriginal += guide.valorOriginal;
      totalEconomizado += guide.valorDesconto;
      totalEncargos += guide.encargosAtraso;
      totalMulta += guide.valorMulta;
    }

    totalPago = Math.round(totalPago * 100) / 100;
    totalSemDesconto = Math.round(totalSemDesconto * 100) / 100;
    totalOriginal = Math.round(totalOriginal * 100) / 100;
    totalEconomizado = Math.round(totalEconomizado * 100) / 100;
    totalEncargos = Math.round(totalEncargos * 100) / 100;
    totalMulta = Math.round(totalMulta * 100) / 100;
    const economiaPct =
      totalSemDesconto > 0 ? Math.round((totalEconomizado / totalSemDesconto) * 1000) / 10 : 0;

    const maxMonthAxis = Math.max(
      1,
      ...months.map((m) =>
        Math.max(m.valorPago, m.valorSemDesconto, m.economia, m.encargosAtraso),
      ),
    );

    const cityRows: CityExecutiveRow[] = cities.map((city) => {
      const bucket = guidesByCity.get(city.id);
      if (bucket && bucket.guides.length > 0) {
        return {
          id: city.id,
          nomeUf: `${city.nome}/${city.uf}`,
          titular: bucket.valorPago > 0 ? bucket.titular : null,
          qtdGuias: bucket.guides.length,
          status: 'ATIVA',
          valorPago: bucket.valorPago,
          valorSemDesconto: bucket.valorSemDesconto,
          valorOriginal: bucket.valorOriginal,
          economia: bucket.economia,
          economiaPct: bucket.economiaPct,
          encargosAtraso: bucket.encargosAtraso,
          valorMulta: bucket.valorMulta,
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
        valorOriginal: 0,
        economia: 0,
        economiaPct: 0,
        encargosAtraso: 0,
        valorMulta: 0,
      };
    });

    const citiesWithGuides = cityRows.filter((c) => c.status === 'ATIVA').length;

    return {
      scopedGuides,
      months,
      maxMonthAxis,
      totalPago,
      totalSemDesconto,
      totalOriginal,
      totalEconomizado,
      totalEncargos,
      totalMulta,
      economiaPct,
      cityRows,
      citiesWithGuides,
      totalCities: cities.length,
    };
  }, [cities, data, liveMunicipios, guideStatus, selectedCity]);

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

  const selectedCityLive = selectedCity ? liveMunicipios[selectedCity.id] : undefined;
  const selectedTitular =
    guideStatus !== 'ABERTAS' || !selectedCity
      ? null
      : selectedCity.id === 'florianopolis' && data && data.valorTotal > 0 && data.imovel.nomeContribuinte
        ? `${data.imovel.nomeContribuinte} (${formatCpfCnpj(data.imovel.cpfCnpjContribuinte)})`
        : selectedCityLive && selectedCityLive.valorAPagar > 0 && selectedCityLive.contribuinte
          ? selectedCityLive.contribuinte
          : null;

  const isEmptySelection =
    guideStatus === 'PAGAS' || (selectedCity !== null && executive.scopedGuides.length === 0);

  return (
    <div className="portal-scroll-panel h-full overflow-y-auto p-5 sm:p-8">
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
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[var(--danger)]" />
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
              aria-label="Resumo executivo financeiro"
              className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
            >
              <div className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-5">
                <p className="text-[12px] text-[var(--muted)]">
                  {guideStatus === 'PAGAS' ? 'Valor Pago' : 'Total Atual a Pagar'}
                </p>
                <p className="mt-1.5 font-mono text-[26px] font-semibold tabular-nums text-[var(--text)]">
                  {formatBRL(executive.totalPago)}
                </p>
                <p className="mt-1 font-mono text-[11px] tabular-nums text-[var(--muted)]">
                  Original (1ª data): {formatBRL(executive.totalOriginal)}
                </p>
              </div>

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
                    : `Desconto em dia (${String(executive.economiaPct).replace('.', ',')}%)`}
                </p>
              </div>

              <div className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-5">
                <p className="text-[12px] text-[var(--muted)]">Multa e Juros por Atraso</p>
                <p
                  className={`mt-1.5 font-mono text-[26px] font-semibold tabular-nums ${
                    executive.totalEncargos > 0 ? 'text-[var(--orange)]' : 'text-[var(--muted)]'
                  }`}
                >
                  {formatBRL(executive.totalEncargos)}
                </p>
                <p className="mt-1 text-[11px] text-[var(--muted)]">
                  {executive.totalEncargos > 0
                    ? `Iria economizar na 1ª data${
                        executive.totalMulta > 0 ? ` · Multa ${formatBRL(executive.totalMulta)}` : ''
                      }`
                    : 'Sem acréscimos por atraso'}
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
                        {activeMonth.label}: Atual {formatBRL(activeMonth.valorPago)}
                        {activeMonth.economia > 0 && (
                          <>
                            {' '}
                            · Economizou{' '}
                            <span className="text-[var(--emerald)]">
                              {formatBRL(activeMonth.economia)}
                            </span>
                          </>
                        )}
                        {activeMonth.encargosAtraso > 0 && (
                          <>
                            {' '}
                            · Atraso{' '}
                            <span className="text-[var(--orange)]">
                              +{formatBRL(activeMonth.encargosAtraso)}
                            </span>
                          </>
                        )}
                      </div>
                    )}
                  </div>

                  <div className="mt-5">
                    <svg
                      viewBox="0 0 920 230"
                      className="h-56 w-full select-none"
                      role="img"
                      aria-label="Gráfico executivo mensal de valor, economia e atraso"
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
                              fontFamily="JetBrains Mono, monospace"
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
                        const encH = (m.encargosAtraso / executive.maxMonthAxis) * 155;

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

                            {m.encargosAtraso > 0 && (
                              <rect
                                x={groupX + 24}
                                y={185 - encH}
                                width="18"
                                height={Math.max(3, encH)}
                                rx="2"
                                fill="var(--orange)"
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
                      <div className="flex flex-wrap items-center gap-5 text-[var(--muted)]">
                        <span className="inline-flex items-center gap-1.5">
                          <span className="h-2.5 w-2.5 rounded-xs bg-[var(--blue)]" />
                          <span>Valor Atual</span>
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <span className="h-2.5 w-2.5 rounded-xs bg-[var(--emerald)]" />
                          <span>Economia Obtida</span>
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <span className="h-2.5 w-2.5 rounded-xs bg-[var(--orange)]" />
                          <span>Multa/Juros atraso</span>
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
                        const isAtraso = g.encargosAtraso > 0;
                        const cheio = isAtraso
                          ? g.valorFinal
                          : g.valorSemDesconto > 0
                            ? g.valorSemDesconto
                            : g.valorFinal + g.valorDesconto;
                        const pct = isAtraso
                          ? Math.round((g.encargosAtraso / Math.max(1, g.valorFinal)) * 1000) / 10
                          : cheio > 0
                            ? Math.round((g.valorDesconto / cheio) * 1000) / 10
                            : 0;
                        const baseBar = isAtraso
                          ? Math.round((g.valorOriginal / Math.max(1, cheio)) * 100)
                          : Math.round((g.valorFinal / Math.max(1, cheio)) * 100);
                        const diffBar = isAtraso
                          ? Math.round((g.encargosAtraso / Math.max(1, cheio)) * 100)
                          : Math.round((g.valorDesconto / Math.max(1, cheio)) * 100);

                        return (
                          <div
                            key={g.id}
                            className="grid grid-cols-1 items-center gap-3 py-3 sm:grid-cols-12"
                          >
                            <div className="sm:col-span-4">
                              <p className="text-[13px] font-medium text-[var(--text)]">
                                {g.label} · {g.parcela}
                              </p>
                              <p className="font-mono text-[11px] tabular-nums text-[var(--muted)]">
                                Vencimento: {g.dataVencimentoDisplay}
                                {g.titular ? ` · ${g.titular}` : ''}
                              </p>
                            </div>

                            <div className="sm:col-span-4">
                              <div className="flex h-2.5 w-full overflow-hidden rounded-sm bg-[var(--surface-raised)]">
                                <div
                                  className="h-full bg-[var(--blue)]"
                                  style={{ width: `${baseBar}%` }}
                                />
                                <div
                                  className={`h-full ${isAtraso ? 'bg-[var(--orange)]' : 'bg-[var(--emerald)]'}`}
                                  style={{ width: `${diffBar}%` }}
                                />
                              </div>
                            </div>

                            <div className="flex items-center justify-between gap-4 font-mono text-[12px] tabular-nums sm:col-span-4 sm:justify-end">
                              {isAtraso ? (
                                <>
                                  <div className="text-right">
                                    <p className="text-[10px] text-[var(--muted)]">1ª data (Orig.)</p>
                                    <p className="text-[var(--text)]">{formatBRL(g.valorOriginal)}</p>
                                  </div>
                                  <div className="text-right">
                                    <p className="text-[10px] text-[var(--muted)]">Multa/Juros</p>
                                    <p className="font-semibold text-[var(--orange)]">
                                      +{formatBRL(g.encargosAtraso)}
                                    </p>
                                  </div>
                                  <div className="text-right">
                                    <p className="text-[10px] text-[var(--muted)]">Atual</p>
                                    <p className="font-semibold text-[var(--text)]">
                                      {formatBRL(g.valorFinal)}
                                    </p>
                                  </div>
                                </>
                              ) : (
                                <>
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
                                </>
                              )}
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
                          const isAtraso = row.encargosAtraso > 0;
                          const basePct = isAtraso
                            ? Math.round((row.valorOriginal / maxCityScale) * 100)
                            : Math.round((row.valorPago / maxCityScale) * 100);
                          const diffPct = isAtraso
                            ? Math.round((row.encargosAtraso / maxCityScale) * 100)
                            : Math.round((row.economia / maxCityScale) * 100);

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
                                      style={{ width: `${basePct}%` }}
                                    />
                                    <div
                                      className={`h-full ${isAtraso ? 'bg-[var(--orange)]' : 'bg-[var(--emerald)]'}`}
                                      style={{ width: `${diffPct}%` }}
                                    />
                                  </div>
                                ) : (
                                  <div className="h-2 w-full rounded-sm bg-[var(--surface-raised)]" />
                                )}
                              </div>

                              <div className="flex items-center justify-between gap-4 font-mono text-[12px] tabular-nums sm:col-span-4 sm:justify-end">
                                {isAtraso ? (
                                  <>
                                    <div className="text-right">
                                      <p className="text-[10px] text-[var(--muted)]">Original</p>
                                      <p className="text-[var(--text)]">
                                        {formatBRL(row.valorOriginal)}
                                      </p>
                                    </div>
                                    <div className="text-right">
                                      <p className="text-[10px] text-[var(--muted)]">Atraso</p>
                                      <p className="font-semibold text-[var(--orange)]">
                                        +{formatBRL(row.encargosAtraso)}
                                      </p>
                                    </div>
                                    <div className="text-right">
                                      <p className="text-[10px] text-[var(--muted)]">Atual</p>
                                      <p className="font-semibold text-[var(--text)]">
                                        {formatBRL(row.valorPago)}
                                      </p>
                                    </div>
                                  </>
                                ) : (
                                  <>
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
                                  </>
                                )}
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
