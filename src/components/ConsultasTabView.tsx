import { useMemo, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  FileX2,
  MapPin,
  PanelLeftClose,
  PanelLeftOpen,
} from 'lucide-react';
import type { CityEntry } from '../data/cities.ts';
import {
  buildFailureCatalog,
  type AcessoFilterStatus,
  type CityConsultaInfo,
  type CnpjConsultaItem,
  type ConsultaFalhaStatus,
} from '../data/consultasFalhas.ts';
import type {
  ConsultaGuiaResponse,
  ConsultaMunicipioResponse,
} from '../types/tributos.ts';
import { formatBRL } from '../utils/formatters.ts';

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

type AcessoFiltroPrincipal = 'TODOS' | AcessoFilterStatus;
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
  const [acessoFilter, setAcessoFilter] = useState<AcessoFiltroPrincipal>('TODOS');
  const [viewMode, setViewMode] = useState<ViewMode>('POR_CIDADE');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('TODOS');
  const [motivoFilter, setMotivoFilter] = useState<string>('TODOS');
  const [filterText, setFilterText] = useState('');
  const [panelCollapsed, setPanelCollapsed] = useState(false);
  const [selectedCityId, setSelectedCityId] = useState<string | null>(null);
  const [selectedCnpjId, setSelectedCnpjId] = useState<string | null>(null);

  const { cityConsultas, cnpjConsultas, motivoCategorias, overview } = useMemo(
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
    return cityConsultas.filter((item) => {
      if (acessoFilter !== 'TODOS' && item.acessoStatus !== acessoFilter) return false;
      if (statusFilter !== 'TODOS' && item.status !== statusFilter) return false;
      if (motivoFilter !== 'TODOS') {
        if (item.acessoStatus !== 'SEM_ACESSO' || item.motivoCategoria !== motivoFilter) {
          return false;
        }
      }
      if (!normalizedFilter) return true;
      const titularesText = item.titularesLista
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
  }, [cityConsultas, acessoFilter, statusFilter, motivoFilter, normalizedFilter]);

  const filteredCnpjs = useMemo(() => {
    return cnpjConsultas.filter((item) => {
      if (acessoFilter !== 'TODOS' && item.acessoStatus !== acessoFilter) return false;
      if (statusFilter !== 'TODOS' && item.status !== statusFilter) return false;
      if (motivoFilter !== 'TODOS') {
        if (item.acessoStatus !== 'SEM_ACESSO' || item.motivoCategoria !== motivoFilter) {
          return false;
        }
      }
      if (!normalizedFilter) return true;
      return `${item.cityNomeUf} ${item.documento} ${item.titular} ${item.motivoCategoria} ${item.motivoCurto} ${item.portalReferencia}`
        .toLowerCase()
        .includes(normalizedFilter);
    });
  }, [cnpjConsultas, acessoFilter, statusFilter, motivoFilter, normalizedFilter]);

  const selectedCityItem: CityConsultaInfo | null = useMemo(() => {
    if (!selectedCityId) return null;
    return cityConsultas.find((c) => c.city.id === selectedCityId) ?? null;
  }, [cityConsultas, selectedCityId]);

  const selectedCnpjItem: CnpjConsultaItem | null = useMemo(() => {
    if (!selectedCnpjId) return null;
    return cnpjConsultas.find((c) => c.id === selectedCnpjId) ?? null;
  }, [cnpjConsultas, selectedCnpjId]);

  const activeSelection =
    viewMode === 'POR_CIDADE' ? selectedCityItem : selectedCnpjItem;

  const listCount =
    viewMode === 'POR_CIDADE' ? filteredCities.length : filteredCnpjs.length;

  const comAcessoList = useMemo(
    () => cityConsultas.filter((c) => c.acessoStatus === 'COM_ACESSO'),
    [cityConsultas],
  );

  function handleChangeAcessoPrincipal(next: AcessoFiltroPrincipal) {
    setAcessoFilter(next);
    if (next === 'COM_ACESSO') {
      setMotivoFilter('TODOS');
      if (statusFilter === 'SEM_ACESSO') setStatusFilter('TODOS');
    } else if (next === 'SEM_ACESSO') {
      if (statusFilter === 'COM_GUIAS' || statusFilter === 'SEM_GUIAS') {
        setStatusFilter('TODOS');
      }
    }
  }

  function renderStatusText(item: { acessoStatus: AcessoFilterStatus; status: ConsultaFalhaStatus }) {
    if (item.status === 'COM_GUIAS') {
      return <span className="font-medium text-[var(--emerald)]">Com acesso · Com guias</span>;
    }
    if (item.status === 'SEM_GUIAS') {
      return <span className="font-medium text-[var(--blue)]">Com acesso · Sem guias</span>;
    }
    return <span className="font-medium text-[var(--orange)]">Sem acesso</span>;
  }

  function renderListContent(isMobile: boolean) {
    const comAcessoCnpjs = cnpjConsultas.filter((c) => c.acessoStatus === 'COM_ACESSO').length;
    const semAcessoCnpjs = cnpjConsultas.filter((c) => c.acessoStatus === 'SEM_ACESSO').length;

    const todosAcessoCount =
      viewMode === 'POR_CIDADE' ? overview.totalCidades : overview.totalCnpjs;
    const comAcessoCount =
      viewMode === 'POR_CIDADE' ? overview.cidadesComAcesso : comAcessoCnpjs;
    const semAcessoCount =
      viewMode === 'POR_CIDADE' ? overview.cidadesSemAcesso : semAcessoCnpjs;

    return (
      <>
        <div className="space-y-2 border-b border-[var(--border)] px-3 py-2.5">
          {/* Filtro Principal: Todos / Com Acesso / Sem Acesso */}
          <div>
            <p className="mb-1 text-[10px] font-semibold tracking-[0.04em] text-[var(--muted)] uppercase">
              Acesso (Filtro Principal)
            </p>
            <div
              role="group"
              aria-label="Filtro principal de acesso"
              className="grid grid-cols-3 gap-0.5 rounded-lg border border-[var(--border)] bg-[var(--surface-raised)] p-0.5"
            >
              <button
                type="button"
                aria-pressed={acessoFilter === 'TODOS'}
                onClick={() => handleChangeAcessoPrincipal('TODOS')}
                className={`rounded-md px-1.5 py-1.5 text-[11px] font-semibold transition-colors whitespace-nowrap ${
                  acessoFilter === 'TODOS'
                    ? 'bg-[var(--blue-bg)] text-[var(--blue)]'
                    : 'text-[var(--muted)] hover:text-[var(--text)]'
                }`}
              >
                Todos ({todosAcessoCount})
              </button>
              <button
                type="button"
                aria-pressed={acessoFilter === 'COM_ACESSO'}
                onClick={() => handleChangeAcessoPrincipal('COM_ACESSO')}
                className={`rounded-md px-1.5 py-1.5 text-[11px] font-semibold transition-colors whitespace-nowrap ${
                  acessoFilter === 'COM_ACESSO'
                    ? 'bg-[var(--blue-bg)] text-[var(--blue)]'
                    : 'text-[var(--muted)] hover:text-[var(--text)]'
                }`}
              >
                Com acesso ({comAcessoCount})
              </button>
              <button
                type="button"
                aria-pressed={acessoFilter === 'SEM_ACESSO'}
                onClick={() => handleChangeAcessoPrincipal('SEM_ACESSO')}
                className={`rounded-md px-1.5 py-1.5 text-[11px] font-semibold transition-colors whitespace-nowrap ${
                  acessoFilter === 'SEM_ACESSO'
                    ? 'bg-[var(--blue-bg)] text-[var(--blue)]'
                    : 'text-[var(--muted)] hover:text-[var(--text)]'
                }`}
              >
                Sem acesso ({semAcessoCount})
              </button>
            </div>
          </div>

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
              Por Cidade ({cityConsultas.length})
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
              Por CNPJ ({cnpjConsultas.length})
            </button>
          </div>

          {/* Sub-filtro por Situação + Motivo */}
          <div className="grid grid-cols-1 gap-1.5">
            <select
              aria-label="Filtrar por situação das guias"
              value={statusFilter}
              onChange={(e) => {
                const next = e.target.value as StatusFilter;
                setStatusFilter(next);
                if (next === 'COM_GUIAS' || next === 'SEM_GUIAS') {
                  setAcessoFilter('COM_ACESSO');
                  setMotivoFilter('TODOS');
                } else if (next === 'SEM_ACESSO') {
                  setAcessoFilter('SEM_ACESSO');
                }
              }}
              className="h-7 w-full rounded-[7px] border border-[var(--border)] bg-[var(--surface-raised)] px-2 text-[11px] text-[var(--text)] focus:border-[var(--blue)] focus:outline-none"
            >
              <option value="TODOS">Situação: Todas</option>
              <option value="COM_GUIAS">Situação: Com guias em aberto</option>
              <option value="SEM_GUIAS">Situação: Sem guias (acessada)</option>
              <option value="SEM_ACESSO">Situação: Sem acesso</option>
            </select>

            {acessoFilter !== 'COM_ACESSO' && (
              <select
                id="consultas-motivo-filter"
                aria-label="Filtrar por motivo de não ter acesso"
                value={motivoFilter}
                onChange={(e) => {
                  const next = e.target.value;
                  setMotivoFilter(next);
                  if (next !== 'TODOS') {
                    setAcessoFilter('SEM_ACESSO');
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
            )}
          </div>

          <input
            type="search"
            aria-label="Filtrar cidade, CNPJ ou motivo"
            value={filterText}
            onChange={(e) => setFilterText(e.target.value)}
            placeholder="Filtrar cidade, CNPJ ou cadastro..."
            className="h-8 w-full rounded-lg border border-[var(--border-primary)] bg-[var(--surface-card)] px-2.5 text-xs text-[var(--text)] placeholder:text-[var(--muted)] focus:border-[var(--accent-primary)] focus:outline-none"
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
                const qtdDocs = item.titularesLista.length;
                const qtdImoveis = item.imoveis.length;
                return (
                  <button
                    key={item.city.id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setSelectedCityId(item.city.id)}
                    className={`group flex w-full items-center justify-between gap-2.5 rounded-lg px-3 py-2 text-left transition-colors ${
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
                              : item.acessoStatus === 'COM_ACESSO'
                                ? 'text-[var(--emerald)]'
                                : 'text-[var(--muted)]'
                          }`}
                          strokeWidth={1.8}
                        />
                        <span
                          className={`truncate text-[13px] ${
                            isSelected
                              ? 'font-semibold text-white'
                              : 'font-medium text-[var(--text)]'
                          }`}
                        >
                          {item.city.nome}/{item.city.uf}
                        </span>
                      </div>
                      <p
                        className={`pl-5.5 text-[11px] leading-snug ${
                          isSelected ? 'text-blue-100/90' : 'text-[var(--muted)]'
                        }`}
                      >
                        {isSelected ? (
                          <span>
                            {item.status === 'COM_GUIAS'
                              ? 'Com acesso · Com guias'
                              : item.status === 'SEM_GUIAS'
                                ? 'Com acesso · Sem guias'
                                : 'Sem acesso'}
                          </span>
                        ) : (
                          renderStatusText(item)
                        )}
                      </p>
                      <p
                        className={`truncate pl-5.5 font-mono text-[11px] tabular-nums ${
                          isSelected ? 'text-blue-100/80' : 'text-[var(--muted)]'
                        }`}
                      >
                        {qtdImoveis} {qtdImoveis === 1 ? 'imóvel' : 'imóveis'} · {qtdDocs}{' '}
                        {qtdDocs === 1 ? 'CNPJ/CPF' : 'CNPJs/CPFs'}
                      </p>
                    </div>

                    <ChevronRight
                      className={`h-3.5 w-3.5 shrink-0 transition-transform ${
                        isSelected
                          ? 'text-blue-100'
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
                    className={`group flex w-full items-center justify-between gap-2.5 rounded-lg px-3 py-2 text-left transition-colors ${
                      isSelected
                        ? 'bg-[var(--accent-primary)] text-white shadow-sm'
                        : 'text-[var(--text-secondary)] hover:bg-[var(--surface-hover)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    <div className="min-w-0 flex-1 space-y-0.5">
                      <p
                        className={`truncate text-[12px] ${
                          isSelected
                            ? 'font-semibold text-white'
                            : 'font-medium text-[var(--text)]'
                        }`}
                      >
                        {item.titular}
                      </p>
                      <p
                        className={`truncate font-mono text-[11px] tabular-nums ${
                          isSelected ? 'text-blue-100/90' : 'text-[var(--muted)]'
                        }`}
                      >
                        {item.documento} · {item.cityNomeUf}
                      </p>
                      <p
                        className={`truncate text-[11px] ${
                          isSelected ? 'text-blue-100/85' : 'text-[var(--muted)]'
                        }`}
                      >
                        {isSelected ? (
                          <span>
                            {item.status === 'COM_GUIAS'
                              ? 'Com acesso · Com guias'
                              : item.status === 'SEM_GUIAS'
                                ? 'Com acesso · Sem guias'
                                : 'Sem acesso'}
                          </span>
                        ) : (
                          renderStatusText(item)
                        )}
                        {item.acessoStatus === 'SEM_ACESSO' && (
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
                          ? 'text-blue-100'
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

  function renderOverviewCards() {
    return (
      <div className="h-full overflow-y-auto p-5 sm:p-8">
        <div className="mx-auto max-w-[980px] space-y-6">
          <div className="border-b border-[var(--border)] pb-4">
            <p className="text-[12px] text-[var(--muted)]">
              Panorama da carteira e status de conexão aos portais municipais
            </p>
            <h1 className="mt-1 text-[22px] font-semibold tracking-tight text-[var(--text)]">
              Resumo de Consultas
            </h1>
          </div>

          {/* 4 Cards principais: Cidades, Acesso, Imóveis e CNPJs */}
          <section
            aria-label="Indicadores gerais de consultas"
            className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
          >
            <div className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-5">
              <p className="text-[12px] text-[var(--muted)]">Total de Cidades</p>
              <p className="mt-1.5 font-mono text-[26px] font-semibold tabular-nums text-[var(--text)]">
                {overview.totalCidades}
              </p>
              <p className="mt-1 text-[11px] text-[var(--muted)]">
                <span className="font-medium text-[var(--emerald)]">
                  {overview.cidadesComAcesso} com acesso
                </span>{' '}
                ·{' '}
                <span className="font-medium text-[var(--orange)]">
                  {overview.cidadesSemAcesso} sem acesso
                </span>
              </p>
            </div>

            <div className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-5">
              <p className="text-[12px] text-[var(--muted)]">Imóveis na Planilha</p>
              <p className="mt-1.5 font-mono text-[26px] font-semibold tabular-nums text-[var(--text)]">
                {overview.totalImoveis.toLocaleString('pt-BR')}
              </p>
              <p className="mt-1 text-[11px] text-[var(--muted)]">
                {overview.totalImoveisComCadastro.toLocaleString('pt-BR')} com Nº Cadastro ·{' '}
                {overview.imoveisComAcesso} em locais com acesso
              </p>
            </div>

            <div className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-5">
              <p className="text-[12px] text-[var(--muted)]">CNPJs / CPFs</p>
              <p className="mt-1.5 font-mono text-[26px] font-semibold tabular-nums text-[var(--text)]">
                {overview.totalCnpjs}
              </p>
              <p className="mt-1 text-[11px] text-[var(--muted)]">
                {overview.cnpjsComAcesso} com acesso · {overview.cnpjsSemAcesso} sem acesso
              </p>
            </div>

            <div className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-5">
              <p className="text-[12px] text-[var(--muted)]">Sem Acesso: Inscrição</p>
              <p className="mt-1.5 font-mono text-[26px] font-semibold tabular-nums text-[var(--text)]">
                {overview.semAcessoComInscricao}{' '}
                <span className="text-[14px] font-normal text-[var(--muted)]">
                  / {overview.cidadesSemAcesso}
                </span>
              </p>
              <p className="mt-1 text-[11px] text-[var(--muted)]">
                {overview.semAcessoComInscricao} já têm inscrição ·{' '}
                {overview.semAcessoSemInscricao} sem inscrição
              </p>
            </div>
          </section>

          {/* Quais temos acesso vs Quais não temos acesso */}
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
            {/* Com acesso */}
            <section
              aria-label="Cidades com acesso"
              className="flex flex-col overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--surface)]"
            >
              <div className="flex items-center justify-between border-b border-[var(--border)] bg-[var(--surface-raised)] px-4 py-3">
                <div>
                  <h2 className="text-[13px] font-semibold text-[var(--text)]">
                    Cidades com Acesso ({overview.cidadesComAcesso})
                  </h2>
                  <p className="text-[11px] text-[var(--muted)]">
                    Automação chega até a aba de guias ao vivo
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => handleChangeAcessoPrincipal('COM_ACESSO')}
                  className="rounded border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1 text-[11px] font-medium text-[var(--blue)] hover:bg-[var(--surface-hover)] whitespace-nowrap"
                >
                  Filtrar
                </button>
              </div>

              <div className="divide-y divide-[var(--border)]">
                {comAcessoList.map((item) => (
                  <button
                    key={item.city.id}
                    type="button"
                    onClick={() => {
                      setViewMode('POR_CIDADE');
                      setSelectedCityId(item.city.id);
                    }}
                    className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left transition-colors hover:bg-[var(--surface-hover)]"
                  >
                    <div className="min-w-0 space-y-0.5">
                      <p className="text-[13px] font-semibold text-[var(--text)]">
                        {item.city.nome}/{item.city.uf}
                      </p>
                      <p className="text-[11px] text-[var(--muted)]">
                        {item.status === 'COM_GUIAS'
                          ? `${item.qtdGuias} ${item.qtdGuias === 1 ? 'guia' : 'guias'} · ${formatBRL(item.valorTotal)}`
                          : 'Sem guias em aberto no portal'}
                      </p>
                    </div>
                    <div className="text-right font-mono text-[11px] tabular-nums text-[var(--muted)] whitespace-nowrap">
                      <p>
                        {item.imoveis.length}{' '}
                        {item.imoveis.length === 1 ? 'imóvel' : 'imóveis'}
                      </p>
                      <p>
                        {item.titularesLista.length}{' '}
                        {item.titularesLista.length === 1 ? 'CNPJ/CPF' : 'CNPJs/CPFs'}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </section>

            {/* Sem acesso por motivo */}
            <section
              aria-label="Cidades sem acesso por motivo"
              className="flex flex-col overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--surface)]"
            >
              <div className="flex items-center justify-between border-b border-[var(--border)] bg-[var(--surface-raised)] px-4 py-3">
                <div>
                  <h2 className="text-[13px] font-semibold text-[var(--text)]">
                    Cidades sem Acesso ({overview.cidadesSemAcesso})
                  </h2>
                  <p className="text-[11px] text-[var(--muted)]">
                    Clique em um motivo para filtrar a lista ao lado
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => handleChangeAcessoPrincipal('SEM_ACESSO')}
                  className="rounded border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1 text-[11px] font-medium text-[var(--blue)] hover:bg-[var(--surface-hover)] whitespace-nowrap"
                >
                  Filtrar
                </button>
              </div>

              <div className="divide-y divide-[var(--border)]">
                {overview.motivoBreakdown.map((m) => (
                  <button
                    key={m.motivo}
                    type="button"
                    onClick={() => {
                      setAcessoFilter('SEM_ACESSO');
                      setStatusFilter('TODOS');
                      setMotivoFilter(m.motivo);
                      setViewMode('POR_CIDADE');
                    }}
                    className="flex w-full items-center justify-between gap-3 px-4 py-2.5 text-left transition-colors hover:bg-[var(--surface-hover)]"
                  >
                    <div className="min-w-0">
                      <p className="truncate text-[12px] font-medium text-[var(--text)]">
                        {m.motivo}
                      </p>
                      <p className="font-mono text-[11px] tabular-nums text-[var(--muted)]">
                        {m.imoveisCount.toLocaleString('pt-BR')} imóveis · {m.cnpjsCount} CNPJs/CPFs
                      </p>
                    </div>
                    <span className="font-mono text-[12px] font-semibold tabular-nums text-[var(--orange)] whitespace-nowrap">
                      {m.cidadesCount} {m.cidadesCount === 1 ? 'cidade' : 'cidades'}
                    </span>
                  </button>
                ))}
              </div>
            </section>
          </div>
        </div>
      </div>
    );
  }

  function renderDetailView() {
    if (viewMode === 'POR_CIDADE' && selectedCityItem) {
      const {
        city,
        acessoStatus,
        status,
        hasInscricao,
        qtdImoveisComCadastro,
        valorTotal,
        qtdGuias,
        motivoCategoria,
        motivoDetalhado,
        portalReferencia,
        requisitoParaLiberar,
        titularesLista,
        imoveis,
      } = selectedCityItem;

      return (
        <div className="h-full overflow-y-auto p-5 sm:p-8">
          <div className="mx-auto max-w-[840px] space-y-5">
            <div className="flex flex-col justify-between gap-3 border-b border-[var(--border)] pb-5 sm:flex-row sm:items-end">
              <div className="space-y-1">
                <button
                  type="button"
                  onClick={() => setSelectedCityId(null)}
                  className="mb-1 hidden items-center gap-1 text-[11px] font-medium text-[var(--blue)] hover:underline md:inline-flex"
                >
                  <ArrowLeft className="h-3 w-3" />
                  <span>Voltar para o resumo geral</span>
                </button>
                <p className="text-[12px] text-[var(--muted)]">
                  {acessoStatus === 'COM_ACESSO'
                    ? status === 'COM_GUIAS'
                      ? 'Com acesso · Com guias'
                      : 'Com acesso · Sem guias'
                    : 'Sem acesso'}{' '}
                  · {city.uf} ·{' '}
                  {hasInscricao
                    ? `${qtdImoveisComCadastro || 1} inscrição(ões) cadastrada(s)`
                    : 'Sem inscrição cadastrada'}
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

            {acessoStatus === 'COM_ACESSO' ? (
              <section
                aria-label="Status com acesso"
                className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-6 space-y-4"
              >
                <div className="flex items-start gap-3">
                  {status === 'COM_GUIAS' ? (
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[var(--emerald)]" />
                  ) : (
                    <FileX2 className="mt-0.5 h-5 w-5 shrink-0 text-[var(--blue)]" />
                  )}
                  <div className="space-y-1">
                    <p className="text-[12px] font-medium text-[var(--emerald)]">
                      {status === 'COM_GUIAS'
                        ? `Com acesso · ${qtdGuias} ${qtdGuias === 1 ? 'guia' : 'guias'} (${formatBRL(valorTotal)})`
                        : 'Com acesso · Sem guias em aberto'}
                    </p>
                    <h2 className="text-[16px] font-semibold text-[var(--text)]">
                      {motivoCategoria}
                    </h2>
                    <p className="pt-1 text-[13px] leading-relaxed text-[var(--muted)]">
                      {motivoDetalhado}
                    </p>
                  </div>
                </div>
                <div className="border-t border-[var(--border)] pt-3">
                  <p className="text-[11px] text-[var(--muted)]">Portal / Origem</p>
                  <p className="mt-0.5 text-[13px] font-medium text-[var(--text)]">
                    {portalReferencia}
                  </p>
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

            {imoveis.length > 0 && (
              <section className="overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--surface)]">
                <div className="flex items-center justify-between border-b border-[var(--border)] bg-[var(--surface-raised)] px-4 py-2.5">
                  <h3 className="text-[12px] font-semibold text-[var(--text)]">
                    Imóveis / Nº Cadastro Prefeitura (Planilha)
                  </h3>
                  <span className="font-mono text-[11px] tabular-nums text-[var(--muted)]">
                    {imoveis.length} {imoveis.length === 1 ? 'imóvel' : 'imóveis'}
                  </span>
                </div>

                <div className="max-h-72 divide-y divide-[var(--border)] overflow-y-auto">
                  {imoveis.map((im, idx) => (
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

            {titularesLista.length > 0 && (
              <section className="overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--surface)]">
                <div className="flex items-center justify-between border-b border-[var(--border)] bg-[var(--surface-raised)] px-4 py-2.5">
                  <h3 className="text-[12px] font-semibold text-[var(--text)]">
                    CNPJs / CPFs vinculados a este município
                  </h3>
                  <span className="font-mono text-[11px] tabular-nums text-[var(--muted)]">
                    {titularesLista.length}{' '}
                    {titularesLista.length === 1 ? 'registro' : 'registros'}
                  </span>
                </div>

                <div className="divide-y divide-[var(--border)]">
                  {titularesLista.map((item, idx) => (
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

    if (viewMode === 'POR_CNPJ' && selectedCnpjItem) {
      return (
        <div className="h-full overflow-y-auto p-5 sm:p-8">
          <div className="mx-auto max-w-[840px] space-y-5">
            <div className="flex flex-col justify-between gap-3 border-b border-[var(--border)] pb-5 sm:flex-row sm:items-end">
              <div className="space-y-1">
                <button
                  type="button"
                  onClick={() => setSelectedCnpjId(null)}
                  className="mb-1 hidden items-center gap-1 text-[11px] font-medium text-[var(--blue)] hover:underline md:inline-flex"
                >
                  <ArrowLeft className="h-3 w-3" />
                  <span>Voltar para o resumo geral</span>
                </button>
                <p className="text-[12px] text-[var(--muted)]">
                  {selectedCnpjItem.cityNomeUf} ·{' '}
                  {selectedCnpjItem.acessoStatus === 'COM_ACESSO'
                    ? selectedCnpjItem.status === 'COM_GUIAS'
                      ? 'Com acesso · Com guias'
                      : 'Com acesso · Sem guias'
                    : 'Sem acesso'}
                </p>
                <h1 className="text-[20px] font-semibold tracking-tight text-[var(--text)]">
                  {selectedCnpjItem.titular}
                </h1>
                <p className="font-mono text-[13px] tabular-nums text-[var(--muted)]">
                  CNPJ / CPF: {selectedCnpjItem.documento}
                </p>
              </div>
            </div>

            {selectedCnpjItem.acessoStatus === 'COM_ACESSO' ? (
              <section className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-6 space-y-2">
                <h2 className="text-[16px] font-semibold text-[var(--text)]">
                  {selectedCnpjItem.motivoCurto}
                </h2>
                <p className="text-[13px] leading-relaxed text-[var(--muted)]">
                  {selectedCnpjItem.motivoDetalhado}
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
                      {selectedCnpjItem.motivoCategoria}
                    </h2>
                    <p className="pt-1 text-[13px] leading-relaxed text-[var(--muted)]">
                      {selectedCnpjItem.motivoDetalhado}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 border-t border-[var(--border)] pt-4 sm:grid-cols-2">
                  <div>
                    <p className="text-[11px] text-[var(--muted)]">Portal / Origem</p>
                    <p className="mt-0.5 text-[13px] font-medium text-[var(--text)]">
                      {selectedCnpjItem.portalReferencia}
                    </p>
                  </div>
                  <div>
                    <p className="text-[11px] text-[var(--muted)]">O que é necessário para acessar</p>
                    <p className="mt-0.5 text-[13px] font-medium text-[var(--text)]">
                      {selectedCnpjItem.requisitoParaLiberar}
                    </p>
                  </div>
                </div>
              </section>
            )}
          </div>
        </div>
      );
    }

    return renderOverviewCards();
  }

  return (
    <div
      className={`grid h-full min-h-0 grid-cols-1 ${
        panelCollapsed
          ? 'md:grid-cols-[56px_minmax(0,1fr)]'
          : 'md:grid-cols-[315px_minmax(0,1fr)] lg:grid-cols-[345px_minmax(0,1fr)]'
      }`}
    >
      {panelCollapsed ? (
        <aside
          aria-label="Consultas recolhido"
          className="portal-menu-2 hidden min-h-0 w-14 flex-col items-center border-r md:flex"
        >
          <div className="flex w-full items-center justify-center border-b border-[var(--border-subtle)] px-2 py-3">
            <button
              type="button"
              onClick={() => setPanelCollapsed(false)}
              aria-label="Expandir painel de consultas"
              title="Expandir painel de consultas"
              className="inline-flex items-center justify-center rounded-lg border border-[var(--border-subtle)] p-1.5 text-[var(--muted)] transition-colors hover:bg-[var(--surface-hover)] hover:text-[var(--blue)]"
            >
              <PanelLeftOpen className="h-4 w-4" strokeWidth={1.8} />
            </button>
          </div>

          <button
            type="button"
            onClick={() => setPanelCollapsed(false)}
            aria-label="Abrir lista de consultas"
            title="Abrir lista de consultas"
            className="flex w-full flex-1 flex-col items-center gap-3 pt-4 text-[var(--muted)] transition-colors hover:bg-[var(--surface-hover)] hover:text-[var(--text)]"
          >
            <AlertCircle className="h-4 w-4 shrink-0" strokeWidth={1.8} />
            <span className="[writing-mode:vertical-rl] rotate-180 text-[11px] font-semibold tracking-[0.08em] uppercase">
              Consultas
            </span>
          </button>
        </aside>
      ) : (
        <aside
          aria-label="Lista de consultas"
          className="portal-menu-2 hidden min-h-0 flex-col border-r md:flex"
        >
          <div className="flex items-center justify-between gap-2 border-b border-[var(--border-subtle)] px-3 py-3">
            <div className="flex items-baseline gap-2 px-1">
              <span className="text-xs font-semibold tracking-wider text-[var(--muted)] uppercase">
                Consultas
              </span>
              <span className="font-mono text-[11px] tabular-nums text-[var(--muted)]">
                {listCount}
              </span>
            </div>
            <button
              type="button"
              onClick={() => setPanelCollapsed(true)}
              aria-label="Recolher painel de consultas"
              title="Recolher painel de consultas"
              className="inline-flex shrink-0 items-center justify-center rounded-lg border border-[var(--border-subtle)] p-1.5 text-[var(--muted)] transition-colors hover:bg-[var(--surface-hover)] hover:text-[var(--blue)]"
            >
              <PanelLeftClose className="h-4 w-4" strokeWidth={1.8} />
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
                  {viewMode === 'POR_CIDADE' && selectedCityItem
                    ? `${selectedCityItem.city.nome}/${selectedCityItem.city.uf}`
                    : selectedCnpjItem?.documento}
                </span>
              </div>
              <div className="min-h-0 flex-1">{renderDetailView()}</div>
            </>
          ) : (
            <div className="flex min-h-0 flex-1 flex-col overflow-y-auto bg-[var(--surface)]">
              <div className="flex min-h-10 items-center justify-between border-b border-[var(--border)] px-3">
                <div className="flex items-baseline gap-2">
                  <h2 className="text-[15px] font-semibold text-[var(--text)]">Consultas</h2>
                  <span className="font-mono text-[11px] tabular-nums text-[var(--muted)]">
                    {listCount}
                  </span>
                </div>
              </div>
              {renderOverviewCards()}
              <div className="border-t border-[var(--border)]">{renderListContent(true)}</div>
            </div>
          )}
        </div>

        <div className="hidden min-h-0 flex-1 md:block">{renderDetailView()}</div>
      </div>
    </div>
  );
}
