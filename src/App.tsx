import { useCallback, useEffect, useMemo, useState } from 'react';
import { AppSidebar, type NavTabId } from './components/AppSidebar.tsx';
import { AppTopBar } from './components/AppTopBar.tsx';
import { ConsultasTabView } from './components/ConsultasTabView.tsx';
import { DashboardTabView } from './components/DashboardTabView.tsx';
import { DownloadTabView } from './components/DownloadTabView.tsx';
import { FloripaWorkspaceView } from './components/FloripaWorkspaceView.tsx';
import { MunicipiosPanel, type CitySummaryInfo } from './components/MunicipiosPanel.tsx';
import { PortalMunicipioWorkspaceView } from './components/PortalMunicipioWorkspaceView.tsx';
import { SuggestionsModal } from './components/SuggestionsModal.tsx';
import { CITIES } from './data/cities.ts';
import type {
  ConsultaGuiaResponse,
  ConsultaMunicipioResponse,
} from './types/tributos.ts';
import { formatBRL } from './utils/formatters.ts';
import {
  getInitialThemeId,
  getThemeOption,
  saveThemeId,
  type ThemeId,
} from './utils/themes.ts';

const DEFAULT_INSCRICAO = '51.67.067.0627.001.047';

const TAB_LABELS: Record<NavTabId, string> = {
  workspace: 'Pagamento de Guias',
  dashboard: 'Dashboard',
  consultas: 'Consultas',
  download: 'Download',
  metricas: 'Métricas',
};

export default function App() {
  const [themeId, setThemeId] = useState<ThemeId>(() => getInitialThemeId());
  const [navCollapsed, setNavCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [panelCollapsed, setPanelCollapsed] = useState(false);
  const [activeTab, setActiveTab] = useState<NavTabId>('workspace');

  const [globalSearch, setGlobalSearch] = useState('');
  const [cityFilter, setCityFilter] = useState('');
  const [selectedCityId, setSelectedCityId] = useState<string | null>(null);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [data, setData] = useState<ConsultaGuiaResponse | null>(null);

  const [liveMunicipios, setLiveMunicipios] = useState<
    Record<string, ConsultaMunicipioResponse | undefined>
  >({});
  const [liveMunicipioLoading, setLiveMunicipioLoading] = useState<Record<string, boolean>>({});
  const [liveMunicipioErrors, setLiveMunicipioErrors] = useState<
    Record<string, string | undefined>
  >({});

  const [suggestionsOpen, setSuggestionsOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const currentTheme = useMemo(() => getThemeOption(themeId), [themeId]);

  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute('data-theme', currentTheme.id);
    root.setAttribute('data-theme-mode', currentTheme.mode);
    root.classList.toggle('dark', currentTheme.mode === 'dark');
    saveThemeId(currentTheme.id);
  }, [currentTheme]);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 3500);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const consultarFloripa = useCallback(async (inscricaoAlvo: string) => {
    const trimmed = inscricaoAlvo.trim();
    if (!trimmed) return;

    setLoading(true);
    setError(null);

    try {
      const response = await fetch('/api/consultar-guia', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ inscricao: trimmed }),
      });

      const payload = (await response.json()) as ConsultaGuiaResponse & { error?: string };
      if (!response.ok) {
        throw new Error(payload.error || 'Erro ao consultar o portal tributário.');
      }

      setData(payload);
    } catch (err) {
      const message =
        err instanceof Error ? err.message : 'Falha de comunicação ao consultar o portal.';
      setError(message);
    } finally {
      setLoading(false);
    }
  }, []);

  const consultarMunicipio = useCallback(
    async (cityId: string, identificador: string, identificadores?: string[]) => {
      const trimmed = identificador.trim();
      if (!cityId || !trimmed) return;

      setLiveMunicipioLoading((prev) => ({ ...prev, [cityId]: true }));
      setLiveMunicipioErrors((prev) => {
        const next = { ...prev };
        delete next[cityId];
        return next;
      });

      const runAttempt = async (): Promise<ConsultaMunicipioResponse> => {
        const response = await fetch('/api/consultar-municipio', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            cityId,
            identificador: trimmed,
            ...(identificadores && identificadores.length > 0 ? { identificadores } : {}),
          }),
        });
        const payload = (await response.json()) as ConsultaMunicipioResponse & { error?: string };
        if (!response.ok) {
          throw new Error(payload.error || 'Falha ao consultar o portal municipal.');
        }
        return payload;
      };

      try {
        let payload: ConsultaMunicipioResponse;
        try {
          payload = await runAttempt();
        } catch {
          await new Promise((resolve) => window.setTimeout(resolve, 600));
          payload = await runAttempt();
        }
        setLiveMunicipios((prev) => ({ ...prev, [cityId]: payload }));
      } catch (err) {
        const message =
          err instanceof Error
            ? err.message
            : 'Falha de comunicação ao consultar o portal municipal.';
        setLiveMunicipioErrors((prev) => ({ ...prev, [cityId]: message }));
      } finally {
        setLiveMunicipioLoading((prev) => ({ ...prev, [cityId]: false }));
      }
    },
    [],
  );

  const getUniqueCadastros = useCallback((cityId: string): string[] => {
    const city = CITIES.find((c) => c.id === cityId);
    if (!city) return [];
    return Array.from(
      new Set(
        city.imoveis
          .map((im) => im.cadastroPrefeitura.trim())
          .filter(Boolean),
      ),
    );
  }, []);

  const consultarTodosConectados = useCallback(() => {
    const paranaguaCads = getUniqueCadastros('paranagua-pr');
    const medianeiraCads = getUniqueCadastros('medianeira-pr');

    void consultarMunicipio(
      'paranagua-pr',
      paranaguaCads[0] || '57846',
      paranaguaCads.length > 0
        ? paranaguaCads
        : ['57846', '57921', '255009', '241156', '241067', '241245'],
    );
    void consultarMunicipio(
      'medianeira-pr',
      '1573999',
      medianeiraCads.length > 0 ? medianeiraCads : ['1573999'],
    );
    void consultarMunicipio('serafina-correa-rs', '1377', [
      '1377',
      '01.838.723/0238-44',
      '01.838.723/0255-45',
      '01.838.723/0256-26',
    ]);
    void consultarMunicipio('mirassol-d-oeste-mt', '12598');
    void consultarMunicipio('mariopolis-pr', '1628');
    void consultarMunicipio('nazare-paulista-sp', '2958');
    void consultarMunicipio('duque-de-caxias-rj', '4961279');
    void consultarMunicipio('gaurama-rs', '01.838.723/0228-72');
    void consultarMunicipio('campo-grande-ms', '16100010023');
  }, [consultarMunicipio, getUniqueCadastros]);

  useEffect(() => {
    void consultarFloripa(DEFAULT_INSCRICAO);
    consultarTodosConectados();
  }, [consultarFloripa, consultarTodosConectados]);

  const citySummaries = useMemo((): Record<string, CitySummaryInfo> => {
    const map: Record<string, CitySummaryInfo> = {};
    if (data) {
      const qtdGuias = [data.guiaIptu, data.guiaTcrs].filter(Boolean).length;
      map.florianopolis = {
        valorTotal: data.valorTotal,
        qtdGuias,
        titular: data.imovel.nomeContribuinte || null,
      };
    }
    for (const [cityId, res] of Object.entries(liveMunicipios)) {
      if (!res) continue;
      map[cityId] = {
        valorTotal: res.valorAPagar,
        qtdGuias: res.valorAPagar > 0 ? res.qtdGuias : 0,
        titular: res.valorAPagar > 0 ? res.contribuinte : null,
      };
    }
    return map;
  }, [data, liveMunicipios]);

  const openGuideCities = useMemo(() => {
    return CITIES.filter((city) => {
      const summary = citySummaries[city.id];
      return Boolean(summary && summary.valorTotal > 0 && summary.qtdGuias > 0);
    });
  }, [citySummaries]);

  const anyOpenGuidesLoading =
    loading || Object.values(liveMunicipioLoading).some(Boolean);

  useEffect(() => {
    if (activeTab !== 'workspace' || !selectedCityId) return;
    const isOpen = openGuideCities.some((c) => c.id === selectedCityId);
    if (isOpen) return;
    const stillLoadingSelected =
      selectedCityId === 'florianopolis'
        ? loading
        : Boolean(liveMunicipioLoading[selectedCityId]);
    if (!stillLoadingSelected) {
      setSelectedCityId(null);
    }
  }, [activeTab, selectedCityId, openGuideCities, loading, liveMunicipioLoading]);

  function handleSelectCity(cityId: string) {
    if (activeTab === 'dashboard') {
      setSelectedCityId((prev) => (prev === cityId ? null : cityId));
      return;
    }
    setActiveTab('workspace');
    setSelectedCityId(cityId);
    if (cityId === 'florianopolis' && !data && !loading) {
      void consultarFloripa(DEFAULT_INSCRICAO);
    }
  }

  function handleSelectTab(tab: NavTabId) {
    setActiveTab(tab);
    if (tab === 'download' || tab === 'dashboard') {
      if (!data && !loading) {
        void consultarFloripa(DEFAULT_INSCRICAO);
      }
      return;
    }
    if (tab !== 'workspace' && tab !== 'consultas') {
      setToastMessage(`${TAB_LABELS[tab]} selecionado. Esta aba será configurada na próxima etapa.`);
    }
  }

  function handlePrimaryAction() {
    void consultarFloripa(DEFAULT_INSCRICAO);
    consultarTodosConectados();
  }

  const sidebarCities = activeTab === 'workspace' ? openGuideCities : CITIES;
  const selectedCity = selectedCityId ? CITIES.find((c) => c.id === selectedCityId) ?? null : null;
  const hasCityPanel = activeTab === 'workspace' || activeTab === 'dashboard';
  const selectedCityLabel =
    hasCityPanel && selectedCity ? `${selectedCity.nome}/${selectedCity.uf}` : null;

  return (
    <div className="portal-canvas flex min-h-screen flex-col md:h-screen md:flex-row md:overflow-hidden">
      {/* Menu 1 Lateral */}
      <AppSidebar
        activeTab={activeTab}
        onSelectTab={handleSelectTab}
        collapsed={navCollapsed}
        onToggleCollapse={() => setNavCollapsed((prev) => !prev)}
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
      />

      {/* Coluna principal: Header + (Menu 2 + Viewport) */}
      <div className="flex min-w-0 flex-1 flex-col md:h-full md:overflow-hidden">
        <AppTopBar
          activeSectionLabel={TAB_LABELS[activeTab]}
          selectedCityLabel={selectedCityLabel}
          searchQuery={globalSearch}
          onSearchChange={(val) => {
            setGlobalSearch(val);
            setCityFilter(val);
          }}
          themeId={themeId}
          onSelectTheme={setThemeId}
          onOpenMobileMenu={() => setMobileMenuOpen(true)}
          onOpenSuggestions={() => setSuggestionsOpen(true)}
          onPrimaryAction={handlePrimaryAction}
          loading={loading}
        />

        <div className="flex min-h-0 flex-1 flex-col md:h-full md:flex-row md:overflow-hidden">
          {/* Menu 2 Lateral (Cidades) */}
          {hasCityPanel && (
            <MunicipiosPanel
              cities={sidebarCities}
              selectedCityId={selectedCityId}
              onSelectCity={handleSelectCity}
              filterText={cityFilter}
              onFilterChange={setCityFilter}
              collapsed={panelCollapsed}
              onToggleCollapse={() => setPanelCollapsed((prev) => !prev)}
              citySummaries={citySummaries}
              loadingCity={loading}
              loadingCities={liveMunicipioLoading}
              onlyOpenGuides={activeTab === 'workspace'}
              isCheckingOpenGuides={anyOpenGuidesLoading}
            />
          )}

          {/* Conteúdo principal */}
          <main className="portal-canvas relative min-h-0 min-w-0 flex-1 overflow-hidden">
            <div key={activeTab} className="animate-view-enter h-full min-h-0">
              {activeTab === 'dashboard' ? (
                <DashboardTabView
                  cities={CITIES}
                  selectedCity={selectedCity}
                  onSelectCity={(cityId) => setSelectedCityId(cityId)}
                  data={data}
                  liveMunicipios={liveMunicipios}
                  loading={loading}
                  error={error}
                  onRefresh={() => {
                    void consultarFloripa(DEFAULT_INSCRICAO);
                    consultarTodosConectados();
                  }}
                />
              ) : activeTab === 'consultas' ? (
                <ConsultasTabView
                  cities={CITIES}
                  floripaData={data}
                  floripaLoading={loading}
                  floripaLiveError={error}
                  liveMunicipios={liveMunicipios}
                  liveMunicipioErrors={liveMunicipioErrors}
                  globalSearch={globalSearch}
                  onOpenCityInPagamento={(cityId) => {
                    setActiveTab('workspace');
                    setSelectedCityId(cityId);
                  }}
                />
              ) : activeTab === 'download' ? (
                <DownloadTabView
                  data={data}
                  liveMunicipios={liveMunicipios}
                  loading={loading}
                  error={error}
                  globalSearch={globalSearch}
                  onRefresh={() => {
                    void consultarFloripa(DEFAULT_INSCRICAO);
                    consultarTodosConectados();
                  }}
                />
              ) : activeTab !== 'workspace' ? (
                <div className="grid h-full place-items-center p-6">
                  <section className="max-w-[460px] space-y-3 text-center">
                    <h2 className="text-[15px] font-semibold text-[var(--text)]">
                      {TAB_LABELS[activeTab]}
                    </h2>
                    <p className="text-[12px] leading-relaxed text-[var(--muted)]">
                      Esta aba será configurada na próxima etapa. Utilize{' '}
                      <strong className="text-[var(--text)]">Pagamento de Guias</strong> para
                      consultar os municípios.
                    </p>
                    <div className="pt-1">
                      <button
                        type="button"
                        onClick={() => setActiveTab('workspace')}
                        className="inline-flex h-8 items-center justify-center rounded-lg bg-[var(--accent-primary)] px-4 text-[12px] font-semibold text-white transition-colors hover:bg-[var(--accent-hover)]"
                      >
                        Voltar para Pagamento de Guias
                      </button>
                    </div>
                  </section>
                </div>
              ) : selectedCity ? (
                <div className="flex h-full flex-col">
                  {/* Mobile back-to-cities header */}
                  <div className="flex items-center justify-between border-b border-[var(--border)] bg-[var(--surface)] px-4 py-2 md:hidden">
                    <button
                      type="button"
                      onClick={() => setSelectedCityId(null)}
                      className="text-[12px] font-medium text-[var(--blue)]"
                    >
                      ← Voltar para Pagamento de Guias
                    </button>
                    <span className="text-[12px] font-semibold text-[var(--text)]">
                      {selectedCity.nome}/{selectedCity.uf}
                    </span>
                  </div>

                  {selectedCity.id === 'florianopolis' ? (
                    <div className="min-h-0 flex-1">
                      <FloripaWorkspaceView
                        loading={loading}
                        error={error}
                        data={data}
                        titulares={selectedCity.titulares}
                        imoveis={selectedCity.imoveis}
                        onRetry={() => void consultarFloripa(DEFAULT_INSCRICAO)}
                      />
                    </div>
                  ) : (
                    <div className="min-h-0 flex-1">
                      <PortalMunicipioWorkspaceView
                        key={selectedCity.id}
                        city={selectedCity}
                        liveData={liveMunicipios[selectedCity.id] ?? null}
                        loading={Boolean(liveMunicipioLoading[selectedCity.id])}
                        error={liveMunicipioErrors[selectedCity.id] ?? null}
                        onRetry={() => {
                          const cads = getUniqueCadastros(selectedCity.id);
                          const ident =
                            cads[0] ||
                            selectedCity.inscricaoPadrao ||
                            selectedCity.titulares[0]?.documento ||
                            '';
                          if (ident) {
                            void consultarMunicipio(
                              selectedCity.id,
                              ident,
                              cads.length > 1 ? cads : undefined,
                            );
                          }
                        }}
                      />
                    </div>
                  )}
                </div>
              ) : (
                <div className="grid h-full place-items-center overflow-y-auto p-6">
                  {/* Desktop empty state until a city is clicked */}
                  <section
                    aria-live="polite"
                    className="hidden max-w-[460px] space-y-2 text-center md:block"
                  >
                    <h2 className="text-[16px] font-semibold text-[var(--text)]">
                      {openGuideCities.length === 0 && anyOpenGuidesLoading
                        ? 'Verificando guias em aberto...'
                        : openGuideCities.length === 0
                          ? 'Nenhuma guia em aberto encontrada'
                          : 'Selecione uma cidade com guias em aberto'}
                    </h2>
                    <p className="text-[13px] leading-relaxed text-[var(--muted)]">
                      {openGuideCities.length === 0 && anyOpenGuidesLoading
                        ? 'Consultando os portais municipais para exibir apenas os municípios com guias disponíveis para pagamento.'
                        : openGuideCities.length === 0
                          ? 'Somente cidades que possuem guias em aberto são listadas nesta aba.'
                          : 'Clique em uma cidade na barra lateral para visualizar os valores e baixar os boletos.'}
                    </p>
                    {panelCollapsed && (
                      <div className="pt-2">
                        <button
                          type="button"
                          onClick={() => setPanelCollapsed(false)}
                          className="inline-flex h-8 items-center rounded-lg border border-[var(--border-primary)] bg-[var(--surface)] px-3.5 text-[12px] font-medium text-[var(--text)] hover:bg-[var(--surface-hover)]"
                        >
                          Exibir painel de cidades
                        </button>
                      </div>
                    )}
                  </section>

                  {/* Mobile city list (somente com guias em aberto) */}
                  <div className="w-full max-w-md space-y-2 self-start md:hidden">
                    <p className="text-[12px] font-semibold tracking-[0.04em] text-[var(--muted)] uppercase">
                      Com guias em aberto ({openGuideCities.length})
                    </p>
                    {openGuideCities.length === 0 ? (
                      <p className="rounded-lg border border-[var(--border)] bg-[var(--surface)] px-4 py-4 text-[13px] text-[var(--muted)]">
                        {anyOpenGuidesLoading
                          ? 'Verificando guias em aberto nos portais...'
                          : 'Nenhuma cidade possui guias em aberto no momento.'}
                      </p>
                    ) : (
                      openGuideCities.map((city) => {
                        const summary = citySummaries[city.id];
                        const valorTotal = summary?.valorTotal ?? 0;
                        const qtdGuias = summary?.qtdGuias ?? 0;
                        const titular = summary?.titular ?? null;
                        const guiasLabel = `${qtdGuias} ${qtdGuias === 1 ? 'guia' : 'guias'}`;

                        return (
                          <button
                            key={city.id}
                            type="button"
                            onClick={() => handleSelectCity(city.id)}
                            className="flex w-full items-center justify-between gap-3 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-4 py-3 text-left hover:bg-[var(--surface-hover)]"
                          >
                            <div className="min-w-0 flex-1 space-y-0.5">
                              <p className="text-[14px] font-medium text-[var(--text)]">
                                {city.nome}/{city.uf}
                              </p>
                              <p className="text-[12px] text-[var(--muted)]">
                                Total:{' '}
                                <span className="font-mono font-medium tabular-nums text-[var(--text)]">
                                  {formatBRL(valorTotal)}
                                </span>
                                <span className="mx-1.5 opacity-60">·</span>
                                <span className="font-mono tabular-nums">{guiasLabel}</span>
                              </p>
                              {valorTotal > 0 && titular && (
                                <p className="truncate text-[11px] text-[var(--muted)]">
                                  Titular: <span className="text-[var(--text)]">{titular}</span>
                                </p>
                              )}
                            </div>
                            <span className="shrink-0 text-[12px] font-semibold text-[var(--blue)]">
                              Abrir →
                            </span>
                          </button>
                        );
                      })
                    )}
                  </div>
                </div>
              )}
            </div>
          </main>
        </div>
      </div>

      <SuggestionsModal open={suggestionsOpen} onClose={() => setSuggestionsOpen(false)} />

      {toastMessage && (
        <div
          role="status"
          className="fixed right-5 bottom-5 z-50 max-w-[min(420px,calc(100vw-40px))] rounded-lg border border-[var(--border)] bg-[var(--surface)] px-4 py-3 text-[13px] text-[var(--text)] shadow-[var(--shadow)]"
        >
          {toastMessage}
        </div>
      )}
    </div>
  );
}
