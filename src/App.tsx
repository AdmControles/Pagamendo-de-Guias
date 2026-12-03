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
  EmissaoGuiaResponse,
  LancamentoItem,
} from './types/tributos.ts';
import { formatBRL } from './utils/formatters.ts';

const DEFAULT_INSCRICAO = '51.67.067.0627.001.047';

const TAB_LABELS: Record<NavTabId, string> = {
  workspace: 'Pagamento de Guias',
  dashboard: 'Dashboard',
  consultas: 'Consultas',
  arquitetura: 'Arquitetura',
  download: 'Download',
  migrar: 'Migrar',
  auditoria: 'Auditoria',
  metricas: 'Métricas',
};

export default function App() {
  const [isLight, setIsLight] = useState(false);
  const [navCollapsed, setNavCollapsed] = useState(false);
  const [panelCollapsed, setPanelCollapsed] = useState(false);
  const [activeTab, setActiveTab] = useState<NavTabId>('workspace');

  const [globalSearch, setGlobalSearch] = useState('');
  const [cityFilter, setCityFilter] = useState('');
  const [selectedCityId, setSelectedCityId] = useState<string | null>(null);

  const [inscricao, setInscricao] = useState(DEFAULT_INSCRICAO);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [data, setData] = useState<ConsultaGuiaResponse | null>(null);

  const [emitindoDebitoId, setEmitindoDebitoId] = useState<number | null>(null);
  const [emissoesByDebito, setEmissoesByDebito] = useState<Record<number, EmissaoGuiaResponse>>({});
  const [emissaoErroByDebito, setEmissaoErroByDebito] = useState<Record<number, string>>({});

  const [liveMunicipios, setLiveMunicipios] = useState<
    Record<string, ConsultaMunicipioResponse | undefined>
  >({});
  const [liveMunicipioLoading, setLiveMunicipioLoading] = useState<Record<string, boolean>>({});
  const [liveMunicipioErrors, setLiveMunicipioErrors] = useState<
    Record<string, string | undefined>
  >({});

  const [suggestionsOpen, setSuggestionsOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    document.body.classList.toggle('light', isLight);
  }, [isLight]);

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
    setEmissoesByDebito({});
    setEmissaoErroByDebito({});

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

  const consultarMunicipio = useCallback(async (cityId: string, identificador: string) => {
    const trimmed = identificador.trim();
    if (!cityId || !trimmed) return;

    setLiveMunicipioLoading((prev) => ({ ...prev, [cityId]: true }));
    setLiveMunicipioErrors((prev) => {
      const next = { ...prev };
      delete next[cityId];
      return next;
    });

    try {
      const response = await fetch('/api/consultar-municipio', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ cityId, identificador: trimmed }),
      });
      const payload = (await response.json()) as ConsultaMunicipioResponse & { error?: string };
      if (!response.ok) {
        throw new Error(payload.error || 'Falha ao consultar o portal municipal.');
      }
      setLiveMunicipios((prev) => ({ ...prev, [cityId]: payload }));
    } catch (err) {
      const message =
        err instanceof Error ? err.message : 'Falha de comunicação ao consultar o portal municipal.';
      setLiveMunicipioErrors((prev) => ({ ...prev, [cityId]: message }));
    } finally {
      setLiveMunicipioLoading((prev) => ({ ...prev, [cityId]: false }));
    }
  }, []);

  useEffect(() => {
    void consultarFloripa(DEFAULT_INSCRICAO);
    void consultarMunicipio('duque-de-caxias-rj', '4961279');
    void consultarMunicipio('gaurama-rs', '01.838.723/0228-72');
    void consultarMunicipio('campo-grande-ms', '16100010023');
  }, [consultarFloripa, consultarMunicipio]);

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

  function handleSelectCity(cityId: string) {
    if (activeTab === 'dashboard') {
      setSelectedCityId((prev) => (prev === cityId ? null : cityId));
      return;
    }
    setActiveTab('workspace');
    setSelectedCityId(cityId);
    if (cityId === 'florianopolis' && !data && !loading) {
      void consultarFloripa(inscricao);
    }
  }

  function handleSelectTab(tab: NavTabId) {
    setActiveTab(tab);
    if (tab === 'download' || tab === 'dashboard') {
      if (!data && !loading) {
        void consultarFloripa(inscricao);
      }
      return;
    }
    if (tab !== 'workspace' && tab !== 'consultas') {
      setToastMessage(`${TAB_LABELS[tab]} selecionado. Esta aba será configurada na próxima etapa.`);
    }
  }

  function handlePrimaryAction() {
    if (activeTab === 'download' || activeTab === 'dashboard') {
      void consultarFloripa(inscricao);
      return;
    }
    setActiveTab('workspace');
    setSelectedCityId('florianopolis');
    if (panelCollapsed) setPanelCollapsed(false);
    void consultarFloripa(inscricao);
  }

  async function handleEmitirGuia(item: LancamentoItem) {
    if (!data || !item.convenioId) return;

    setEmitindoDebitoId(item.id);
    setEmissaoErroByDebito((prev) => {
      const next = { ...prev };
      delete next[item.id];
      return next;
    });

    try {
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
      setEmissoesByDebito((prev) => ({ ...prev, [item.id]: payload }));
    } catch (err) {
      const message =
        err instanceof Error ? err.message : 'Não foi possível emitir o boleto oficial.';
      setEmissaoErroByDebito((prev) => ({ ...prev, [item.id]: message }));
    } finally {
      setEmitindoDebitoId(null);
    }
  }

  const selectedCity = selectedCityId ? CITIES.find((c) => c.id === selectedCityId) ?? null : null;
  const hasCityPanel = activeTab === 'workspace' || activeTab === 'dashboard';

  const desktopGridCols = !hasCityPanel
    ? navCollapsed
      ? 'md:grid-cols-[64px_minmax(0,1fr)]'
      : 'md:grid-cols-[240px_minmax(0,1fr)] lg:grid-cols-[270px_minmax(0,1fr)]'
    : panelCollapsed
      ? navCollapsed
        ? 'md:grid-cols-[64px_44px_minmax(0,1fr)]'
        : 'md:grid-cols-[240px_44px_minmax(0,1fr)] lg:grid-cols-[270px_44px_minmax(0,1fr)]'
      : navCollapsed
        ? 'md:grid-cols-[64px_300px_minmax(0,1fr)] lg:grid-cols-[64px_330px_minmax(0,1fr)]'
        : 'md:grid-cols-[240px_300px_minmax(0,1fr)] lg:grid-cols-[270px_330px_minmax(0,1fr)]';

  return (
    <div className="grid h-screen w-full grid-rows-[48px_minmax(0,1fr)] overflow-hidden bg-[var(--page)] text-[var(--text)]">
      <AppTopBar
        searchQuery={globalSearch}
        onSearchChange={(val) => {
          setGlobalSearch(val);
          setCityFilter(val);
        }}
        isLight={isLight}
        onToggleTheme={() => setIsLight((prev) => !prev)}
        onToggleNav={() => setNavCollapsed((prev) => !prev)}
        onOpenSuggestions={() => setSuggestionsOpen(true)}
        onPrimaryAction={handlePrimaryAction}
        loading={loading}
      />

      <div className={`grid min-h-0 grid-cols-[58px_minmax(0,1fr)] ${desktopGridCols}`}>
        <div className="hidden min-h-0 md:contents">
          <AppSidebar
            activeTab={activeTab}
            onSelectTab={handleSelectTab}
            collapsed={navCollapsed}
            onToggleCollapse={() => setNavCollapsed((prev) => !prev)}
          />
        </div>

        {/* Mobile rail */}
        <div className="contents md:hidden">
          <AppSidebar
            activeTab={activeTab}
            onSelectTab={handleSelectTab}
            collapsed={true}
            onToggleCollapse={() => {}}
          />
        </div>

        {/* Middle panel (desktop) */}
        {hasCityPanel && (
          <div className="hidden min-h-0 md:contents">
            <MunicipiosPanel
              cities={CITIES}
              selectedCityId={selectedCityId}
              onSelectCity={handleSelectCity}
              filterText={cityFilter}
              onFilterChange={setCityFilter}
              collapsed={panelCollapsed}
              onToggleCollapse={() => setPanelCollapsed((prev) => !prev)}
              citySummaries={citySummaries}
              loadingCity={loading}
            />
          </div>
        )}

        {/* Main content viewport */}
        <main className="relative min-h-0 min-w-0 overflow-hidden bg-[var(--page)]">
          {activeTab === 'dashboard' ? (
            <DashboardTabView
              cities={CITIES}
              selectedCity={selectedCity}
              onSelectCity={(cityId) => setSelectedCityId(cityId)}
              data={data}
              loading={loading}
              error={error}
              onRefresh={() => void consultarFloripa(inscricao)}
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
              loading={loading}
              error={error}
              globalSearch={globalSearch}
              onRefresh={() => void consultarFloripa(inscricao)}
            />
          ) : activeTab !== 'workspace' ? (
            <div className="grid h-full place-items-center p-6">
              <section className="max-w-[460px] space-y-3 text-center">
                <h2 className="text-[15px] font-semibold text-[var(--text)]">
                  {TAB_LABELS[activeTab]}
                </h2>
                <p className="text-[12px] leading-relaxed text-[var(--muted)]">
                  Esta aba será configurada na próxima etapa. Utilize{' '}
                  <strong className="text-[var(--text)]">Pagamento de Guias</strong> para consultar Florianópolis.
                </p>
                <div className="pt-1">
                  <button
                    type="button"
                    onClick={() => setActiveTab('workspace')}
                    className="inline-flex h-8 items-center justify-center rounded-lg border border-[var(--blue-border)] bg-[var(--blue-bg)] px-3.5 text-[12px] font-semibold text-[var(--blue)] hover:brightness-110"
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
                    inscricao={inscricao}
                    onInscricaoChange={setInscricao}
                    onConsultar={(val) => void consultarFloripa(val)}
                    loading={loading}
                    error={error}
                    data={data}
                    titulares={selectedCity.titulares}
                    imoveis={selectedCity.imoveis}
                    emissoesByDebito={emissoesByDebito}
                    emitindoDebitoId={emitindoDebitoId}
                    emissaoErroByDebito={emissaoErroByDebito}
                    onEmitirGuia={(item) => void handleEmitirGuia(item)}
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
                    onConsultar={(ident) => void consultarMunicipio(selectedCity.id, ident)}
                  />
                </div>
              )}
            </div>
          ) : (
            <div className="grid h-full place-items-center overflow-y-auto p-6">
              {/* Desktop empty state until a city is clicked */}
              <section aria-live="polite" className="hidden max-w-[460px] space-y-2 text-center md:block">
                <h2 className="text-[15px] font-semibold text-[var(--text)]">
                  Selecione um município em Cidades
                </h2>
                <p className="text-[12px] leading-relaxed text-[var(--muted)]">
                  Clique em <strong className="text-[var(--text)]">Florianópolis/SC</strong> ou em
                  qualquer cidade ao lado para visualizar o resumo disponível.
                </p>
                {panelCollapsed && (
                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={() => setPanelCollapsed(false)}
                      className="inline-flex h-8 items-center rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 text-[12px] font-medium text-[var(--text)] hover:bg-[var(--surface-hover)]"
                    >
                      Exibir painel de cidades
                    </button>
                  </div>
                )}
              </section>

              {/* Mobile city list */}
              <div className="w-full max-w-md space-y-2 self-start md:hidden">
                <p className="text-[12px] font-semibold tracking-[0.04em] text-[var(--muted)] uppercase">
                  Cidades ({CITIES.length})
                </p>
                {CITIES.map((city) => {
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
                          <span
                            className={`font-mono font-medium tabular-nums ${
                              valorTotal > 0 ? 'text-[var(--text)]' : 'text-[var(--muted)]'
                            }`}
                          >
                            {loading && city.hasData && !summary ? '...' : formatBRL(valorTotal)}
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
                })}
              </div>
            </div>
          )}
        </main>
      </div>

      <SuggestionsModal open={suggestionsOpen} onClose={() => setSuggestionsOpen(false)} />

      {toastMessage && (
        <div
          role="status"
          className="fixed right-5 bottom-5 z-50 max-w-[min(420px,calc(100vw-40px))] rounded-lg border border-[var(--border)] bg-[var(--surface-raised)] px-4 py-3 text-[13px] text-[var(--text)] shadow-[var(--shadow)]"
        >
          {toastMessage}
        </div>
      )}
    </div>
  );
}
