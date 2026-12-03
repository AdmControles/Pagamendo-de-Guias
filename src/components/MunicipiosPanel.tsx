import { ChevronRight, MapPin, PanelLeft } from 'lucide-react';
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
}: MunicipiosPanelProps) {
  if (collapsed) {
    return (
      <aside
        aria-label="Cidades recolhido"
        className="flex min-h-0 w-[44px] flex-col items-center border-r border-[var(--border)] bg-[var(--surface)]"
      >
        <div className="flex min-h-10 w-full items-center justify-center border-b border-[var(--border)]">
          <button
            type="button"
            onClick={onToggleCollapse}
            aria-label="Expandir painel de cidades"
            title="Expandir painel de cidades"
            className="inline-grid h-8 w-8 place-items-center rounded-md border border-transparent text-[var(--muted)] transition-colors hover:border-[var(--border)] hover:bg-[var(--surface-hover)] hover:text-[var(--text)]"
          >
            <PanelLeft className="h-[17px] w-[17px]" strokeWidth={1.7} />
          </button>
        </div>

        <button
          type="button"
          onClick={onToggleCollapse}
          aria-label="Abrir lista de cidades"
          title="Abrir lista de cidades"
          className="flex w-full flex-1 flex-col items-center gap-3 pt-4 text-[var(--muted)] transition-colors hover:bg-[var(--surface-hover)] hover:text-[var(--text)]"
        >
          <MapPin className="h-4 w-4 shrink-0" strokeWidth={1.7} />
          <span className="[writing-mode:vertical-rl] rotate-180 text-[11px] font-semibold tracking-[0.06em] uppercase">
            Cidades
          </span>
        </button>
      </aside>
    );
  }

  const normalizedFilter = filterText.trim().toLowerCase();
  const filteredCities = cities.filter((c) => {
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
  });

  return (
    <aside
      aria-label="Cidades"
      className="flex min-h-0 flex-col border-r border-[var(--border)] bg-[var(--surface)]"
    >
      <div className="flex min-h-10 items-center justify-between border-b border-[var(--border)] px-3">
        <div className="flex items-baseline gap-2">
          <h2 className="text-[15px] font-semibold text-[var(--text)]">Cidades</h2>
          <span className="font-mono text-[11px] tabular-nums text-[var(--muted)]">
            {filteredCities.length}
          </span>
        </div>
        <button
          type="button"
          onClick={onToggleCollapse}
          aria-label="Recolher painel"
          title="Recolher painel"
          className="inline-grid h-8 w-8 place-items-center rounded-md border border-transparent text-[var(--muted)] transition-colors hover:border-[var(--border)] hover:bg-[var(--surface-hover)] hover:text-[var(--text)]"
        >
          <PanelLeft className="h-[17px] w-[17px]" strokeWidth={1.7} />
        </button>
      </div>

      <div className="px-3 py-2.5">
        <input
          type="search"
          aria-label="Filtrar cidade ou UF"
          value={filterText}
          onChange={(e) => onFilterChange(e.target.value)}
          placeholder="Filtrar cidade, UF ou titular..."
          className="h-7 w-full rounded-[7px] border border-[var(--border)] bg-[var(--surface-raised)] px-2.5 text-[12px] text-[var(--text)] placeholder:text-[#a4b2c1] focus:border-[var(--blue)] focus:shadow-[0_0_0_2px_#3694ff2e] focus:outline-none"
        />
      </div>

      <div className="flex-1 overflow-y-auto px-2.5 pb-3">
        {filteredCities.length === 0 ? (
          <p className="mx-auto mt-5 max-w-[260px] p-2.5 text-center text-[12px] leading-relaxed text-[var(--muted)]">
            Nenhuma cidade encontrada para{' '}
            <strong className="text-[var(--text)]">{filterText}</strong>.
          </p>
        ) : (
          <div className="grid gap-1">
            {filteredCities.map((city) => {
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
                  className={`group flex w-full items-center justify-between gap-2.5 rounded-lg border px-3 py-2 text-left transition-colors ${
                    isSelected
                      ? 'border-[var(--blue-border)] bg-[var(--blue-bg)]'
                      : 'border-transparent bg-transparent hover:border-[var(--border)] hover:bg-[var(--surface-hover)]'
                  }`}
                >
                  <div className="min-w-0 flex-1 space-y-0.5">
                    <div className="flex items-center gap-2">
                      <MapPin
                        className={`h-3.5 w-3.5 shrink-0 ${
                          isSelected
                            ? 'text-[var(--blue)]'
                            : city.hasData
                              ? 'text-[var(--text)]'
                              : 'text-[var(--muted)]'
                        }`}
                        strokeWidth={1.8}
                      />
                      <span
                        className={`truncate text-[13px] font-medium ${
                          isSelected ? 'text-[var(--blue)] font-semibold' : 'text-[var(--text)]'
                        }`}
                      >
                        {city.nome}/{city.uf}
                      </span>
                    </div>

                    <p className="pl-5.5 text-[11px] leading-snug text-[var(--muted)]">
                      Total:{' '}
                      <span
                        className={`font-mono font-medium tabular-nums ${
                          valorTotal > 0 ? 'text-[var(--text)]' : 'text-[var(--muted)]'
                        }`}
                      >
                        {loadingCity && city.hasData && !summary ? '...' : formatBRL(valorTotal)}
                      </span>
                      <span className="mx-1.5 opacity-60">·</span>
                      <span className="font-mono tabular-nums">{guiasLabel}</span>
                    </p>

                    {valorTotal > 0 && titular && (
                      <p className="truncate pl-5.5 text-[11px] leading-snug text-[var(--muted)]">
                        Titular: <span className="text-[var(--text)]">{titular}</span>
                      </p>
                    )}
                  </div>

                  <ChevronRight
                    className={`h-3.5 w-3.5 shrink-0 transition-transform ${
                      isSelected
                        ? 'text-[var(--blue)]'
                        : 'text-[var(--muted)] opacity-60 group-hover:translate-x-0.5 group-hover:opacity-100'
                    }`}
                  />
                </button>
              );
            })}
          </div>
        )}
      </div>
    </aside>
  );
}
