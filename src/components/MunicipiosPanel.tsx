import { ChevronRight, MapPin, PanelLeftClose, PanelLeftOpen } from 'lucide-react';
import type { CityEntry } from '../data/cities.ts';
import { formatBRL } from '../utils/formatters.ts';

export interface CitySummaryInfo {
  valorTotal: number;
  qtdGuias: number;
  titular: string | null;
}

interface MunicipiosPanelProps {
  cities: CityEntry[];
  selectedCityId: string | null;
  onSelectCity: (cityId: string) => void;
  filterText: string;
  onFilterChange: (value: string) => void;
  collapsed: boolean;
  onToggleCollapse: () => void;
  citySummaries: Record<string, CitySummaryInfo>;
  loadingCity: boolean;
  loadingCities?: Record<string, boolean>;
  onlyOpenGuides?: boolean;
  isCheckingOpenGuides?: boolean;
}

export function MunicipiosPanel({
  cities,
  selectedCityId,
  onSelectCity,
  filterText,
  onFilterChange,
  collapsed,
  onToggleCollapse,
  citySummaries,
  loadingCity,
  loadingCities = {},
  onlyOpenGuides = false,
  isCheckingOpenGuides = false,
}: MunicipiosPanelProps) {
  if (collapsed) {
    return (
      <aside
        aria-label="Cidades recolhido"
        className="portal-menu-2 hidden w-14 shrink-0 flex-col items-center border-r transition-[width] duration-200 ease-out md:flex md:h-full"
      >
        <div className="flex w-full items-center justify-center border-b border-[var(--border-subtle)] px-2 py-3">
          <button
            type="button"
            onClick={onToggleCollapse}
            aria-label="Expandir painel de cidades"
            title="Expandir painel de cidades"
            className="inline-flex items-center justify-center rounded-lg border border-[var(--border-subtle)] p-1.5 text-[var(--text-muted)] transition-colors hover:bg-[var(--surface-hover)] hover:text-[var(--blue)]"
          >
            <PanelLeftOpen className="h-4 w-4" strokeWidth={1.8} />
          </button>
        </div>

        <button
          type="button"
          onClick={onToggleCollapse}
          aria-label="Abrir lista de cidades"
          title="Abrir lista de cidades"
          className="flex w-full flex-1 flex-col items-center gap-3 pt-4 text-[var(--text-muted)] transition-colors hover:bg-[var(--surface-hover)] hover:text-[var(--text-primary)]"
        >
          <MapPin className="h-4 w-4 shrink-0" strokeWidth={1.8} />
          <span className="[writing-mode:vertical-rl] rotate-180 text-[11px] font-semibold tracking-[0.08em] uppercase">
            Cidades
          </span>
        </button>
      </aside>
    );
  }

  const normalizedFilter = filterText.trim().toLowerCase();
  const filteredCities = cities
    .filter((c) => {
      if (!normalizedFilter) return true;
      const summary = citySummaries[c.id];
      const titularesText = c.titulares.map((t) => `${t.documento} ${t.titular}`).join(' ');
      const imoveisText = c.imoveis
        .slice(0, 50)
        .map((im) => `${im.cadastroPrefeitura} ${im.nomeImovel}`)
        .join(' ');
      return `${c.nome}/${c.uf} ${c.nome} ${c.uf} ${c.inscricaoPadrao ?? ''} ${summary?.titular ?? ''} ${titularesText} ${imoveisText}`
        .toLowerCase()
        .includes(normalizedFilter);
    })
    .sort((a, b) => {
      if (a.id === 'florianopolis') return -1;
      if (b.id === 'florianopolis') return 1;
      const aVal = citySummaries[a.id]?.valorTotal ?? 0;
      const bVal = citySummaries[b.id]?.valorTotal ?? 0;
      if ((aVal > 0) !== (bVal > 0)) return aVal > 0 ? -1 : 1;
      if (aVal !== bVal) return bVal - aVal;
      if (a.hasData !== b.hasData) return a.hasData ? -1 : 1;
      return a.nome.localeCompare(b.nome, 'pt-BR');
    });

  const showSidebarSearch = !onlyOpenGuides || cities.length > 6 || Boolean(filterText.trim());

  return (
    <aside
      aria-label="Cidades"
      className="portal-menu-2 hidden w-72 shrink-0 flex-col border-r transition-[width] duration-200 ease-out md:flex md:h-full lg:w-80"
    >
      <div className="flex items-center justify-between gap-2 border-b border-[var(--border-subtle)] px-3 py-3">
        <div className="flex items-baseline gap-2 px-1">
          <span className="text-xs font-semibold tracking-wider text-[var(--text-muted)] uppercase">
            {onlyOpenGuides ? 'Com guias em aberto' : 'Cidades'}
          </span>
          <span className="font-mono text-[11px] tabular-nums text-[var(--text-muted)]">
            {filteredCities.length}
          </span>
        </div>

        <button
          type="button"
          onClick={onToggleCollapse}
          aria-label="Recolher painel de cidades"
          title="Recolher painel de cidades"
          className="inline-flex shrink-0 items-center justify-center rounded-lg border border-[var(--border-subtle)] p-1.5 text-[var(--text-muted)] transition-colors hover:bg-[var(--surface-hover)] hover:text-[var(--blue)]"
        >
          <PanelLeftClose className="h-4 w-4" strokeWidth={1.8} />
        </button>
      </div>

      {showSidebarSearch && (
        <div className="px-3 py-2.5">
          <input
            type="search"
            aria-label="Filtrar cidade ou UF"
            value={filterText}
            onChange={(e) => onFilterChange(e.target.value)}
            placeholder="Filtrar cidade, UF ou titular..."
            className="h-8 w-full rounded-lg border border-[var(--border-primary)] bg-[var(--surface-card)] px-2.5 text-xs text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-primary)] focus:outline-none"
          />
        </div>
      )}

      <nav
        aria-label="Lista de municípios"
        className={`flex-1 space-y-1 overflow-y-auto px-2.5 pb-3 ${showSidebarSearch ? '' : 'pt-2.5'}`}
      >
        {filteredCities.length === 0 ? (
          <p className="mx-auto mt-5 max-w-[240px] p-2.5 text-center text-xs leading-relaxed text-[var(--text-muted)]">
            {onlyOpenGuides && isCheckingOpenGuides && !filterText.trim()
              ? 'Verificando guias em aberto nos portais...'
              : onlyOpenGuides && !filterText.trim()
                ? 'Nenhuma cidade com guias em aberto no momento.'
                : (
                  <>
                    Nenhuma cidade encontrada para{' '}
                    <strong className="text-[var(--text-primary)]">{filterText}</strong>.
                  </>
                )}
          </p>
        ) : (
          filteredCities.map((city) => {
            const isSelected = selectedCityId === city.id;
            const summary = citySummaries[city.id];
            const valorTotal = summary?.valorTotal ?? 0;
            const qtdGuias = summary?.qtdGuias ?? 0;
            const titular = summary?.titular ?? null;
            const guiasLabel = `${qtdGuias} ${qtdGuias === 1 ? 'guia' : 'guias'}`;

            return (
              <button
                key={city.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => onSelectCity(city.id)}
                className={`group flex w-full items-center justify-between gap-2.5 rounded-lg px-3 py-2.5 text-left transition-colors ${
                  isSelected
                    ? 'bg-[var(--accent-primary)] text-white shadow-sm'
                    : 'text-[var(--text-secondary)] hover:bg-[var(--surface-hover)] hover:text-[var(--text-primary)]'
                }`}
              >
                <div className="min-w-0 flex-1 space-y-0.5">
                  <div className="flex items-center gap-2">
                    <MapPin
                      className={`h-3.5 w-3.5 shrink-0 ${
                        isSelected
                          ? 'text-blue-100'
                          : valorTotal > 0
                            ? 'text-[var(--blue)]'
                            : 'text-[var(--text-muted)]'
                      }`}
                      strokeWidth={1.8}
                    />
                    <span
                      className={`truncate text-[13px] ${
                        isSelected
                          ? 'font-semibold text-white'
                          : 'font-medium text-[var(--text-primary)]'
                      }`}
                    >
                      {city.nome}/{city.uf}
                    </span>
                  </div>

                  <p
                    className={`pl-5.5 text-[11px] leading-snug ${
                      isSelected ? 'text-blue-100/90' : 'text-[var(--text-muted)]'
                    }`}
                  >
                    Total:{' '}
                    <span
                      className={`font-mono font-medium tabular-nums ${
                        isSelected
                          ? 'text-white'
                          : valorTotal > 0
                            ? 'text-[var(--text-primary)]'
                            : 'text-[var(--text-muted)]'
                      }`}
                    >
                      {((city.id === 'florianopolis' && loadingCity) ||
                        Boolean(loadingCities[city.id])) &&
                      !summary
                        ? '...'
                        : formatBRL(valorTotal)}
                    </span>
                    <span className="mx-1.5 opacity-60">·</span>
                    <span className="font-mono tabular-nums">{guiasLabel}</span>
                  </p>

                  {valorTotal > 0 && titular && (
                    <p
                      className={`truncate pl-5.5 text-[11px] leading-snug ${
                        isSelected ? 'text-blue-100/85' : 'text-[var(--text-muted)]'
                      }`}
                    >
                      Titular:{' '}
                      <span className={isSelected ? 'text-white' : 'text-[var(--text-primary)]'}>
                        {titular}
                      </span>
                    </p>
                  )}
                </div>

                <ChevronRight
                  className={`h-3.5 w-3.5 shrink-0 transition-transform ${
                    isSelected
                      ? 'text-blue-100'
                      : 'text-[var(--text-muted)] opacity-60 group-hover:translate-x-0.5 group-hover:opacity-100'
                  }`}
                />
              </button>
            );
          })
        )}
      </nav>
    </aside>
  );
}
