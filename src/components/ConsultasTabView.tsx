import { useMemo, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  ChevronRight,
  FileX2,
  MapPin,
  PanelLeft,
} from 'lucide-react';
import type { CityEntry } from '../data/cities.ts';
import {
  buildFailureCatalog,
  type CityFailureInfo,
  type CnpjFailureItem,
  type ConsultaFalhaStatus,
} from '../data/consultasFalhas.ts';
import type {
  ConsultaGuiaResponse,
  ConsultaMunicipioResponse,
} from '../types/tributos.ts';

interface ConsultasTabViewProps {
  cities: CityEntry[];
  floripaData: ConsultaGuiaResponse | null;
  floripaLoading: boolean;
  floripaLiveError: string | null;
  liveMunicipios?: Record<string, ConsultaMunicipioResponse | undefined>;
  liveMunicipioErrors?: Record<string, string | undefined>;
  globalSearch?: string;
  onOpenCityInPagamento: (cityId: string) => void;
}

type ViewMode = 'POR_CIDADE' | 'POR_CNPJ';
type StatusFilter = 'TODOS' | ConsultaFalhaStatus;

export function ConsultasTabView({
  cities,
  floripaData,
  floripaLoading,
  floripaLiveError,
  liveMunicipios = {},
  liveMunicipioErrors = {},
  globalSearch = '',
  onOpenCityInPagamento,
}: ConsultasTabViewProps) {
  const [viewMode, setViewMode] = useState<ViewMode>('POR_CIDADE');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('TODOS');
  const [motivoFilter, setMotivoFilter] = useState<string>('TODOS');
  const [filterText, setFilterText] = useState('');
  const [panelCollapsed, setPanelCollapsed] = useState(false);
  const [selectedCityId, setSelectedCityId] = useState<string | null>(null);
  const [selectedCnpjId, setSelectedCnpjId] = useState<string | null>(null);

  const { cityFailures, cnpjFailures, motivoCategorias } = useMemo(
    () =>
      buildFailureCatalog(
        cities,
        floripaData,
        floripaLoading,
        floripaLiveError,
        liveMunicipios,
        liveMunicipioErrors,
      ),
    [cities, floripaData, floripaLoading, floripaLiveError, liveMunicipios, liveMunicipioErrors],
  );

  const normalizedFilter = (filterText || globalSearch).trim().toLowerCase();

  const filteredCities = useMemo(() => {
    return cityFailures.filter((item) => {
      if (statusFilter !== 'TODOS' && item.status !== statusFilter) return false;
      if (motivoFilter !== 'TODOS') {
        if (item.status !== 'SEM_ACESSO' || item.motivoCategoria !== motivoFilter) {
          return false;
        }
      }
      if (!normalizedFilter) return true;
      const titularesText = item.titularesFalhos
        .map((t) => `${t.documento} ${t.titular}`)
        .join(' ');
      const imoveisText = item.imoveis
        .slice(0, 40)
        .map((im) => `${im.cadastroPrefeitura} ${im.nomeImovel}`)
        .join(' ');
      return `${item.city.nome}/${item.city.uf} ${item.motivoCategoria} ${item.motivoCurto} ${item.portalReferencia} ${titularesText} ${imoveisText}`
        .toLowerCase()
        .includes(normalizedFilter);
    });
  }, [cityFailures, statusFilter, motivoFilter, normalizedFilter]);

  const filteredCnpjs = useMemo(() => {
    return cnpjFailures.filter((item) => {
      if (statusFilter !== 'TODOS' && item.status !== statusFilter) return false;
      if (motivoFilter !== 'TODOS') {
        if (item.status !== 'SEM_ACESSO' || item.motivoCategoria !== motivoFilter) {
          return false;
        }
      }
      if (!normalizedFilter) return true;
      return `${item.cityNomeUf} ${item.documento} ${item.titular} ${item.motivoCategoria} ${item.motivoCurto} ${item.portalReferencia}`
        .toLowerCase()
        .includes(normalizedFilter);
    });
  }, [cnpjFailures, statusFilter, motivoFilter, normalizedFilter]);

  const selectedCityFailure: CityFailureInfo | null = useMemo(() => {
    if (!selectedCityId) return null;
    return cityFailures.find((c) => c.city.id === selectedCityId) ?? null;
  }, [cityFailures, selectedCityId]);

  const selectedCnpjFailure: CnpjFailureItem | null = useMemo(() => {
    if (!selectedCnpjId) return null;
    return cnpjFailures.find((c) => c.id === selectedCnpjId) ?? null;
  }, [cnpjFailures, selectedCnpjId]);

  const activeSelection =
    viewMode === 'POR_CIDADE' ? selectedCityFailure : selectedCnpjFailure;

  const listCount =
    viewMode === 'POR_CIDADE' ? filteredCities.length : filteredCnpjs.length;

  const semAcessoCount = cityFailures.filter((c) => c.status === 'SEM_ACESSO').length;
  const semGuiasCount = cityFailures.filter((c) => c.status === 'SEM_GUIAS').length;

  function renderStatusText(status: ConsultaFalhaStatus) {
    if (status === 'SEM_GUIAS') {
      return <span className="font-medium text-[var(--muted)]">Sem guias</span>;
    }
    return <span className="font-medium text-[var(--orange)]">Sem acesso</span>;
  }

  function renderListContent(isMobile: boolean) {
    return (
      <>
        <div className="space-y-2 border-b border-[var(--border)] px-3 py-2.5">
          {/* Agrupamento Por Cidade / Por CNPJ */}
          <div
            role="group"
            aria-label="Agrupamento das consultas"
            className="grid grid-cols-2 gap-0.5 rounded-lg border border-[var(--border)] bg-[var(--surface-raised)] p-0.5"
          >
            <button
              type="button"
              onClick={() => setViewMode('POR_CIDADE')}
              className={`rounded-md px-2 py-1 text-[11px] font-medium transition-colors ${
                viewMode === 'POR_CIDADE'
                  ? 'bg-[var(--blue-bg)] text-[var(--blue)]'
                  : 'text-[var(--muted)] hover:text-[var(--text)]'
              }`}
            >
              Por Cidade ({cityFailures.length})
            </button>
            <button
              type="button"
              onClick={() => setViewMode('POR_CNPJ')}
              className={`rounded-md px-2 py-1 text-[11px] font-medium transition-colors ${
                viewMode === 'POR_CNPJ'
                  ? 'bg-[var(--blue-bg)] text-[var(--blue)]'
                  : 'text-[var(--muted)] hover:text-[var(--text)]'
              }`}
            >
              Por CNPJ ({cnpjFailures.length})
            </button>
          </div>

          {/* Filtro por Status (Sem acesso / Sem guias) */}
          <div
            role="group"
            aria-label="Filtrar por situação"
            className="grid grid-cols-3 gap-0.5 rounded-lg border border-[var(--border)] bg-[var(--surface-raised)] p-0.5"
          >
            <button
              type="button"
              onClick={() => setStatusFilter('TODOS')}
              className={`rounded-md px-1.5 py-1 text-[11px] font-medium transition-colors ${
                statusFilter === 'TODOS'
                  ? 'bg-[var(--blue-bg)] text-[var(--blue)]'
                  : 'text-[var(--muted)] hover:text-[var(--text)]'
              }`}
            >
              Todos
            </button>
            <button
              type="button"
              onClick={() => setStatusFilter('SEM_ACESSO')}
              className={`rounded-md px-1.5 py-1 text-[11px] font-medium transition-colors whitespace-nowrap ${
                statusFilter === 'SEM_ACESSO'
                  ? 'bg-[var(--blue-bg)] text-[var(--blue)]'
                  : 'text-[var(--muted)] hover:text-[var(--text)]'
              }`}
            >
              Sem acesso ({semAcessoCount})
            </button>
            <button
              type="button"
              onClick={() => setStatusFilter('SEM_GUIAS')}
              className={`rounded-md px-1.5 py-1 text-[11px] font-medium transition-colors whitespace-nowrap ${
                statusFilter === 'SEM_GUIAS'
                  ? 'bg-[var(--blue-bg)] text-[var(--blue)]'
                  : 'text-[var(--muted)] hover:text-[var(--text)]'
              }`}
            >
              Sem guias ({semGuiasCount})
            </button>
          </div>

          {/* Filtro por Motivo de não ter acesso */}
          <div>
            <label htmlFor="consultas-motivo-filter" className="sr-only">
              Filtrar por motivo de não ter acesso
            </label>
            <select
              id="consultas-motivo-filter"
              value={motivoFilter}
              onChange={(e) => {
                const next = e.target.value;
                setMotivoFilter(next);
                if (next !== 'TODOS' && statusFilter === 'SEM_GUIAS') {
                  setStatusFilter('TODOS');
                }
              }}
              className="h-7 w-full rounded-[7px] border border-[var(--border)] bg-[var(--surface-raised)] px-2 text-[11px] text-[var(--text)] focus:border-[var(--blue)] focus:outline-none"
            >
              <option value="TODOS">Motivo: Todos os motivos</option>
              {motivoCategorias.map((motivo) => (
                <option key={motivo} value={motivo}>
                  Motivo: {motivo}
                </option>
              ))}
            </select>
          </div>

          <input
            type="search"
            aria-label="Filtrar cidade, CNPJ ou motivo"
            value={filterText}
            onChange={(e) => setFilterText(e.target.value)}
            placeholder="Filtrar cidade, CNPJ ou texto..."
            className="h-7 w-full rounded-[7px] border border-[var(--border)] bg-[var(--surface-raised)] px-2.5 text-[12px] text-[var(--text)] placeholder:text-[#a4b2c1] focus:border-[var(--blue)] focus:shadow-[0_0_0_2px_#3694ff2e] focus:outline-none"
          />
        </div>

        <div className={`flex-1 overflow-y-auto px-2.5 py-2 ${isMobile ? 'max-h-full' : ''}`}>
          {listCount === 0 ? (
            <p className="mx-auto mt-5 max-w-[260px] p-2.5 text-center text-[12px] leading-relaxed text-[var(--muted)]">
              Nenhum registro encontrado para os filtros aplicados.
            </p>
          ) : viewMode === 'POR_CIDADE' ? (
            <div className="grid gap-1">
              {filteredCities.map((item) => {
                const isSelected = selectedCityId === item.city.id;
                const qtdDocs = item.titularesFalhos.length;
                return (
                  <button
                    key={item.city.id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setSelectedCityId(item.city.id)}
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
                            isSelected ? 'text-[var(--blue)]' : 'text-[var(--muted)]'
                          }`}
                          strokeWidth={1.8}
                        />
                        <span
                          className={`truncate text-[13px] font-medium ${
                            isSelected
                              ? 'font-semibold text-[var(--blue)]'
                              : 'text-[var(--text)]'
                          }`}
                        >
                          {item.city.nome}/{item.city.uf}
                        </span>
                      </div>
                      <p className="pl-5.5 text-[11px] leading-snug text-[var(--muted)]">
                        {renderStatusText(item.status)}
                        <span className="mx-1.5 opacity-60">·</span>
                        <span className="font-mono tabular-nums">
                          {qtdDocs} {qtdDocs === 1 ? 'CNPJ/CPF' : 'CNPJs/CPFs'}
                        </span>
                      </p>
                      {item.status === 'SEM_ACESSO' && (
                        <p className="truncate pl-5.5 text-[11px] leading-snug text-[var(--muted)]">
                          {item.motivoCategoria}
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
          ) : (
            <div className="grid gap-1">
              {filteredCnpjs.map((item) => {
                const isSelected = selectedCnpjId === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setSelectedCnpjId(item.id)}
                    className={`group flex w-full items-center justify-between gap-2.5 rounded-lg border px-3 py-2 text-left transition-colors ${
                      isSelected
                        ? 'border-[var(--blue-border)] bg-[var(--blue-bg)]'
                        : 'border-transparent bg-transparent hover:border-[var(--border)] hover:bg-[var(--surface-hover)]'
                    }`}
                  >
                    <div className="min-w-0 flex-1 space-y-0.5">
                      <p
                        className={`truncate text-[12px] font-medium ${
                          isSelected
                            ? 'font-semibold text-[var(--blue)]'
                            : 'text-[var(--text)]'
                        }`}
                      >
                        {item.titular}
                      </p>
                      <p className="truncate font-mono text-[11px] tabular-nums text-[var(--muted)]">
                        {item.documento} · {item.cityNomeUf}
                      </p>
                      <p className="truncate text-[11px] text-[var(--muted)]">
                        {renderStatusText(item.status)}
                        {item.status === 'SEM_ACESSO' && (
                          <>
                            <span className="mx-1.5 opacity-60">·</span>
                            <span>{item.motivoCategoria}</span>
                          </>
                        )}
                      </p>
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
      </>
    );
  }

  function renderDetailView() {
    if (viewMode === 'POR_CIDADE' && selectedCityFailure) {
      const {
        city,
        status,
        motivoCategoria,
        motivoDetalhado,
        portalReferencia,
        requisitoParaLiberar,
        titularesFalhos,
      } = selectedCityFailure;

      return (
        <div className="h-full overflow-y-auto p-5 sm:p-8">
          <div className="mx-auto max-w-[840px] space-y-5">
            <div className="flex flex-col justify-between gap-3 border-b border-[var(--border)] pb-5 sm:flex-row sm:items-end">
              <div className="space-y-1">
                <p className="text-[12px] text-[var(--muted)]">
                  {status === 'SEM_GUIAS' ? 'Sem guias' : 'Sem acesso'} · {city.uf}
                </p>
                <h1 className="text-[22px] font-semibold tracking-tight text-[var(--text)]">
                  {city.nome}/{city.uf}
                </h1>
              </div>

              {city.connectorId && (
                <button
                  type="button"
                  onClick={() => onOpenCityInPagamento(city.id)}
                  className="inline-flex h-9 items-center gap-2 rounded-lg border border-[var(--blue-border)] bg-[var(--blue-bg)] px-3.5 text-[12px] font-semibold text-[var(--blue)] hover:brightness-110 whitespace-nowrap shrink-0"
                >
                  <span>Abrir em Pagamento de Guias</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            {status === 'SEM_GUIAS' ? (
              <section
                aria-label="Status sem guias"
                className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-6 space-y-2"
              >
                <div className="flex items-start gap-3">
                  <FileX2 className="mt-0.5 h-5 w-5 shrink-0 text-[var(--muted)]" />
                  <div className="space-y-1">
                    <h2 className="text-[16px] font-semibold text-[var(--text)]">Sem guias</h2>
                    <p className="text-[13px] leading-relaxed text-[var(--muted)]">
                      {motivoDetalhado}
                    </p>
                  </div>
                </div>
              </section>
            ) : (
              <section
                aria-label="Motivo de não ter acesso"
                className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-6 space-y-4"
              >
                <div className="flex items-start gap-3">
                  <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[var(--orange)]" />
                  <div className="space-y-1">
                    <p className="text-[12px] font-medium text-[var(--orange)]">Sem acesso</p>
                    <h2 className="text-[16px] font-semibold text-[var(--text)]">
                      {motivoCategoria}
                    </h2>
                    <p className="pt-1 text-[13px] leading-relaxed text-[var(--muted)]">
                      {motivoDetalhado}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 border-t border-[var(--border)] pt-4 sm:grid-cols-2">
                  <div>
                    <p className="text-[11px] text-[var(--muted)]">Portal / Origem</p>
                    <p className="mt-0.5 text-[13px] font-medium text-[var(--text)]">
                      {portalReferencia}
                    </p>
                  </div>
                  <div>
                    <p className="text-[11px] text-[var(--muted)]">O que é necessário para acessar</p>
                    <p className="mt-0.5 text-[13px] font-medium text-[var(--text)]">
                      {requisitoParaLiberar}
                    </p>
                  </div>
                </div>
              </section>
            )}

            {selectedCityFailure.imoveis.length > 0 && (
              <section className="overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--surface)]">
                <div className="flex items-center justify-between border-b border-[var(--border)] bg-[var(--surface-raised)] px-4 py-2.5">
                  <h3 className="text-[12px] font-semibold text-[var(--text)]">
                    Imóveis / Nº Cadastro Prefeitura (Planilha)
                  </h3>
                  <span className="font-mono text-[11px] tabular-nums text-[var(--muted)]">
                    {selectedCityFailure.imoveis.length}{' '}
                    {selectedCityFailure.imoveis.length === 1 ? 'imóvel' : 'imóveis'}
                  </span>
                </div>

                <div className="max-h-72 divide-y divide-[var(--border)] overflow-y-auto">
                  {selectedCityFailure.imoveis.map((im, idx) => (
                    <div
                      key={`${im.cadastroPrefeitura}-${im.matricula}-${idx}`}
                      className="flex flex-col justify-between gap-1 px-4 py-2.5 sm:flex-row sm:items-center sm:gap-4"
                    >
                      <div className="min-w-0">
                        <p className="truncate text-[13px] font-medium text-[var(--text)]">
                          {im.nomeImovel}
                        </p>
                        <p className="text-[11px] text-[var(--muted)]">
                          {im.situacao || '—'} · Matrícula: {im.matricula || '—'}
                        </p>
                      </div>
                      <span className="font-mono text-[12px] tabular-nums text-[var(--text)] whitespace-nowrap">
                        {im.cadastroPrefeitura || 'Sem cadastro'}
                      </span>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {titularesFalhos.length > 0 && (
              <section className="overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--surface)]">
                <div className="flex items-center justify-between border-b border-[var(--border)] bg-[var(--surface-raised)] px-4 py-2.5">
                  <h3 className="text-[12px] font-semibold text-[var(--text)]">
                    CNPJs / CPFs vinculados a este município
                  </h3>
                  <span className="font-mono text-[11px] tabular-nums text-[var(--muted)]">
                    {titularesFalhos.length}{' '}
                    {titularesFalhos.length === 1 ? 'registro' : 'registros'}
                  </span>
                </div>

                <div className="divide-y divide-[var(--border)]">
                  {titularesFalhos.map((item, idx) => (
                    <div
                      key={`${item.documento}-${idx}`}
                      className="flex flex-col justify-between gap-1 px-4 py-2.5 sm:flex-row sm:items-center sm:gap-4"
                    >
                      <span className="text-[13px] font-medium text-[var(--text)]">
                        {item.titular}
                      </span>
                      <span className="font-mono text-[12px] tabular-nums text-[var(--muted)] whitespace-nowrap">
                        {item.documento}
                      </span>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>
        </div>
      );
    }

    if (viewMode === 'POR_CNPJ' && selectedCnpjFailure) {
      return (
        <div className="h-full overflow-y-auto p-5 sm:p-8">
          <div className="mx-auto max-w-[840px] space-y-5">
            <div className="flex flex-col justify-between gap-3 border-b border-[var(--border)] pb-5 sm:flex-row sm:items-end">
              <div className="space-y-1">
                <p className="text-[12px] text-[var(--muted)]">
                  {selectedCnpjFailure.cityNomeUf} ·{' '}
                  {selectedCnpjFailure.status === 'SEM_GUIAS' ? 'Sem guias' : 'Sem acesso'}
                </p>
                <h1 className="text-[20px] font-semibold tracking-tight text-[var(--text)]">
                  {selectedCnpjFailure.titular}
                </h1>
                <p className="font-mono text-[13px] tabular-nums text-[var(--muted)]">
                  CNPJ / CPF: {selectedCnpjFailure.documento}
                </p>
              </div>
            </div>

            {selectedCnpjFailure.status === 'SEM_GUIAS' ? (
              <section className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-6">
                <h2 className="text-[16px] font-semibold text-[var(--text)]">Sem guias</h2>
                <p className="mt-1 text-[13px] leading-relaxed text-[var(--muted)]">
                  {selectedCnpjFailure.motivoDetalhado}
                </p>
              </section>
            ) : (
              <section
                aria-label="Motivo de não ter acesso do CNPJ"
                className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-6 space-y-4"
              >
                <div className="flex items-start gap-3">
                  <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[var(--orange)]" />
                  <div className="space-y-1">
                    <p className="text-[12px] font-medium text-[var(--orange)]">Sem acesso</p>
                    <h2 className="text-[16px] font-semibold text-[var(--text)]">
                      {selectedCnpjFailure.motivoCategoria}
                    </h2>
                    <p className="pt-1 text-[13px] leading-relaxed text-[var(--muted)]">
                      {selectedCnpjFailure.motivoDetalhado}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 border-t border-[var(--border)] pt-4 sm:grid-cols-2">
                  <div>
                    <p className="text-[11px] text-[var(--muted)]">Portal / Origem</p>
                    <p className="mt-0.5 text-[13px] font-medium text-[var(--text)]">
                      {selectedCnpjFailure.portalReferencia}
                    </p>
                  </div>
                  <div>
                    <p className="text-[11px] text-[var(--muted)]">O que é necessário para acessar</p>
                    <p className="mt-0.5 text-[13px] font-medium text-[var(--text)]">
                      {selectedCnpjFailure.requisitoParaLiberar}
                    </p>
                  </div>
                </div>
              </section>
            )}
          </div>
        </div>
      );
    }

    return (
      <div className="grid h-full place-items-center p-6">
        <section aria-live="polite" className="max-w-[480px] space-y-2 text-center">
          <h2 className="text-[15px] font-semibold text-[var(--text)]">
            Selecione uma cidade ou CNPJ ao lado
          </h2>
          <p className="text-[12px] leading-relaxed text-[var(--muted)]">
            Locais onde a automação acessou as guias com sucesso (como{' '}
            <strong className="text-[var(--text)]">Florianópolis/SC</strong>) não aparecem aqui.
            Esta lista exibe apenas consultas com <strong className="text-[var(--text)]">Sem acesso</strong>{' '}
            (não conseguiu chegar até a aba de guias) ou <strong className="text-[var(--text)]">Sem guias</strong>.
          </p>
        </section>
      </div>
    );
  }

  return (
    <div
      className={`grid h-full min-h-0 grid-cols-1 ${
        panelCollapsed
          ? 'md:grid-cols-[44px_minmax(0,1fr)]'
          : 'md:grid-cols-[300px_minmax(0,1fr)] lg:grid-cols-[330px_minmax(0,1fr)]'
      }`}
    >
      {panelCollapsed ? (
        <aside
          aria-label="Consultas recolhido"
          className="hidden min-h-0 w-[44px] flex-col items-center border-r border-[var(--border)] bg-[var(--surface)] md:flex"
        >
          <div className="flex min-h-10 w-full items-center justify-center border-b border-[var(--border)]">
            <button
              type="button"
              onClick={() => setPanelCollapsed(false)}
              aria-label="Expandir painel de consultas"
              title="Expandir painel de consultas"
              className="inline-grid h-8 w-8 place-items-center rounded-md border border-transparent text-[var(--muted)] transition-colors hover:border-[var(--border)] hover:bg-[var(--surface-hover)] hover:text-[var(--text)]"
            >
              <PanelLeft className="h-[17px] w-[17px]" strokeWidth={1.7} />
            </button>
          </div>

          <button
            type="button"
            onClick={() => setPanelCollapsed(false)}
            aria-label="Abrir lista de consultas"
            title="Abrir lista de consultas"
            className="flex w-full flex-1 flex-col items-center gap-3 pt-4 text-[var(--muted)] transition-colors hover:bg-[var(--surface-hover)] hover:text-[var(--text)]"
          >
            <AlertCircle className="h-4 w-4 shrink-0" strokeWidth={1.7} />
            <span className="[writing-mode:vertical-rl] rotate-180 text-[11px] font-semibold tracking-[0.06em] uppercase">
              Consultas
            </span>
          </button>
        </aside>
      ) : (
        <aside
          aria-label="Lista de consultas"
          className="hidden min-h-0 flex-col border-r border-[var(--border)] bg-[var(--surface)] md:flex"
        >
          <div className="flex min-h-10 items-center justify-between border-b border-[var(--border)] px-3">
            <div className="flex items-baseline gap-2">
              <h2 className="text-[15px] font-semibold text-[var(--text)]">Consultas</h2>
              <span className="font-mono text-[11px] tabular-nums text-[var(--muted)]">
                {listCount}
              </span>
            </div>
            <button
              type="button"
              onClick={() => setPanelCollapsed(true)}
              aria-label="Recolher painel de consultas"
              title="Recolher painel de consultas"
              className="inline-grid h-8 w-8 place-items-center rounded-md border border-transparent text-[var(--muted)] transition-colors hover:border-[var(--border)] hover:bg-[var(--surface-hover)] hover:text-[var(--text)]"
            >
              <PanelLeft className="h-[17px] w-[17px]" strokeWidth={1.7} />
            </button>
          </div>

          {renderListContent(false)}
        </aside>
      )}

      <div className="flex min-h-0 flex-col overflow-hidden bg-[var(--page)]">
        <div className="flex min-h-0 flex-1 flex-col md:hidden">
          {activeSelection ? (
            <>
              <div className="flex items-center justify-between border-b border-[var(--border)] bg-[var(--surface)] px-4 py-2">
                <button
                  type="button"
                  onClick={() => {
                    if (viewMode === 'POR_CIDADE') setSelectedCityId(null);
                    else setSelectedCnpjId(null);
                  }}
                  className="text-[12px] font-medium text-[var(--blue)]"
                >
                  ← Voltar para Consultas
                </button>
                <span className="truncate text-[12px] font-semibold text-[var(--text)]">
                  {viewMode === 'POR_CIDADE' && selectedCityFailure
                    ? `${selectedCityFailure.city.nome}/${selectedCityFailure.city.uf}`
                    : selectedCnpjFailure?.documento}
                </span>
              </div>
              <div className="min-h-0 flex-1">{renderDetailView()}</div>
            </>
          ) : (
            <div className="flex min-h-0 flex-1 flex-col bg-[var(--surface)]">
              <div className="flex min-h-10 items-center justify-between border-b border-[var(--border)] px-3">
                <div className="flex items-baseline gap-2">
                  <h2 className="text-[15px] font-semibold text-[var(--text)]">Consultas</h2>
                  <span className="font-mono text-[11px] tabular-nums text-[var(--muted)]">
                    {listCount}
                  </span>
                </div>
              </div>
              {renderListContent(true)}
            </div>
          )}
        </div>

        <div className="hidden min-h-0 flex-1 md:block">{renderDetailView()}</div>
      </div>
    </div>
  );
}
