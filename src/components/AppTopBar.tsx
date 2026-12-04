import { useEffect, useRef, useState } from 'react';
import {
  Check,
  ChevronDown,
  Menu,
  MessageSquarePlus,
  Moon,
  RefreshCw,
  Search,
  Sun,
} from 'lucide-react';
import { THEME_OPTIONS, getThemeOption, type ThemeId } from '../utils/themes.ts';

interface AppTopBarProps {
  activeSectionLabel: string;
  selectedCityLabel?: string | null;
  searchQuery: string;
  onSearchChange: (value: string) => void;
  themeId: ThemeId;
  onSelectTheme: (themeId: ThemeId) => void;
  onOpenMobileMenu: () => void;
  onOpenSuggestions: () => void;
  onPrimaryAction: () => void;
  loading: boolean;
}

const LIGHT_THEMES = THEME_OPTIONS.filter((t) => t.mode === 'light');
const DARK_THEMES = THEME_OPTIONS.filter((t) => t.mode === 'dark');

export function AppTopBar({
  activeSectionLabel,
  selectedCityLabel,
  searchQuery,
  onSearchChange,
  themeId,
  onSelectTheme,
  onOpenMobileMenu,
  onOpenSuggestions,
  onPrimaryAction,
  loading,
}: AppTopBarProps) {
  const [themeMenuOpen, setThemeMenuOpen] = useState(false);
  const popoverRef = useRef<HTMLDivElement | null>(null);
  const currentTheme = getThemeOption(themeId);

  useEffect(() => {
    if (!themeMenuOpen) return;
    function handleOutsideClick(e: MouseEvent) {
      if (popoverRef.current && !popoverRef.current.contains(e.target as Node)) {
        setThemeMenuOpen(false);
      }
    }
    function handleEscape(e: KeyboardEvent) {
      if (e.key === 'Escape') setThemeMenuOpen(false);
    }
    document.addEventListener('mousedown', handleOutsideClick);
    window.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      window.removeEventListener('keydown', handleEscape);
    };
  }, [themeMenuOpen]);

  return (
    <header className="portal-header z-20 flex shrink-0 items-center justify-between gap-4 border-b px-4 py-2.5 sm:px-6">
      {/* Zona 1: Menu mobile + Breadcrumb */}
      <div className="flex min-w-0 items-center gap-3">
        <button
          type="button"
          onClick={onOpenMobileMenu}
          aria-label="Abrir menu"
          className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--surface-subtle)] px-2.5 py-1.5 text-xs font-semibold text-[var(--text-secondary)] transition-colors hover:bg-[var(--surface-hover)] hover:text-[var(--text-primary)] md:hidden whitespace-nowrap shrink-0"
        >
          <Menu className="h-4 w-4" />
          <span>Menu</span>
        </button>

        <div className="flex min-w-0 items-center gap-2 text-xs text-[var(--text-muted)]">
          <span className="font-display font-medium text-[var(--text-secondary)] whitespace-nowrap">
            Portal Tributário
          </span>
          <span aria-hidden="true">/</span>
          <span className="truncate font-semibold text-[var(--blue)]">{activeSectionLabel}</span>
          {selectedCityLabel && (
            <>
              <span aria-hidden="true" className="hidden sm:inline">
                /
              </span>
              <span className="hidden truncate font-medium text-[var(--text-secondary)] sm:inline">
                {selectedCityLabel}
              </span>
            </>
          )}
        </div>
      </div>

      {/* Zona 2: Pesquisa compacta */}
      <label className="relative hidden max-w-[380px] flex-1 items-center text-[var(--text-muted)] lg:flex">
        <Search className="pointer-events-none absolute left-3 h-3.5 w-3.5" strokeWidth={1.8} />
        <input
          type="search"
          aria-label="Pesquisar municípios, inscrições ou tributos"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Pesquisar cidade, inscrição ou tributo..."
          className="h-8 w-full rounded-lg border border-[var(--border-primary)] bg-[var(--surface-subtle-alt)] pr-3 pl-8 text-xs text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-primary)] focus:outline-none"
        />
      </label>

      {/* Zona 3: Seletor de Temas + Ações */}
      <div className="flex shrink-0 items-center gap-2">
        <div ref={popoverRef} className="relative">
          <button
            type="button"
            onClick={() => setThemeMenuOpen((prev) => !prev)}
            aria-expanded={themeMenuOpen}
            aria-label="Alterar tema de cores"
            className="inline-flex h-8 items-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--surface-subtle)] px-2.5 text-xs font-semibold text-[var(--text-secondary)] transition-colors hover:bg-[var(--surface-hover)] hover:text-[var(--text-primary)] whitespace-nowrap shrink-0"
          >
            {currentTheme.mode === 'dark' ? (
              <Moon className="h-3.5 w-3.5 text-[var(--blue)]" />
            ) : (
              <Sun className="h-3.5 w-3.5 text-[var(--blue)]" />
            )}
            <span className="hidden sm:inline">{currentTheme.shortLabel}</span>
            <ChevronDown className="h-3.5 w-3.5 opacity-60" />
          </button>

          {themeMenuOpen && (
            <div className="animate-popover-in absolute right-0 z-40 mt-2 w-64 overflow-hidden rounded-lg border border-[var(--border-primary)] bg-[var(--surface-card)] shadow-[var(--shadow)]">
              <div className="flex items-center justify-between border-b border-[var(--border-subtle)] bg-[var(--surface-subtle-alt)] px-3.5 py-2.5">
                <span className="text-xs font-bold text-[var(--text-primary)]">
                  Aparência e Tons
                </span>
                <span className="text-[11px] text-[var(--text-muted)]">
                  {currentTheme.mode === 'dark' ? 'Escuro' : 'Claro'}
                </span>
              </div>

              <div className="space-y-3 p-2.5">
                <div className="space-y-1">
                  <div className="flex items-center gap-1.5 px-1.5 text-[11px] font-semibold tracking-wider text-[var(--text-muted)] uppercase">
                    <Sun className="h-3 w-3" />
                    <span>Claro (3 tons)</span>
                  </div>
                  {LIGHT_THEMES.map((option) => {
                    const active = themeId === option.id;
                    return (
                      <button
                        key={option.id}
                        type="button"
                        onClick={() => {
                          onSelectTheme(option.id);
                          setThemeMenuOpen(false);
                        }}
                        className={`flex w-full items-center justify-between gap-2 rounded-md px-2.5 py-1.5 text-xs transition-colors ${
                          active
                            ? 'bg-[var(--accent-soft)] font-semibold text-[var(--blue)]'
                            : 'text-[var(--text-secondary)] hover:bg-[var(--surface-hover)] hover:text-[var(--text-primary)]'
                        }`}
                      >
                        <span className="flex min-w-0 items-center gap-2">
                          <span
                            aria-hidden="true"
                            className="flex h-4 w-4 shrink-0 items-center justify-end overflow-hidden rounded border border-[var(--border-primary)]"
                            style={{ backgroundColor: option.previewBg }}
                          >
                            <span
                              className="h-full w-1.5"
                              style={{ backgroundColor: option.previewMenu1 }}
                            />
                          </span>
                          <span className="truncate">{option.label}</span>
                        </span>
                        {active && <Check className="h-3.5 w-3.5 shrink-0 text-[var(--blue)]" />}
                      </button>
                    );
                  })}
                </div>

                <div className="space-y-1 border-t border-[var(--border-subtle)] pt-2.5">
                  <div className="flex items-center gap-1.5 px-1.5 text-[11px] font-semibold tracking-wider text-[var(--text-muted)] uppercase">
                    <Moon className="h-3 w-3" />
                    <span>Escuro (3 tons)</span>
                  </div>
                  {DARK_THEMES.map((option) => {
                    const active = themeId === option.id;
                    return (
                      <button
                        key={option.id}
                        type="button"
                        onClick={() => {
                          onSelectTheme(option.id);
                          setThemeMenuOpen(false);
                        }}
                        className={`flex w-full items-center justify-between gap-2 rounded-md px-2.5 py-1.5 text-xs transition-colors ${
                          active
                            ? 'bg-[var(--accent-soft)] font-semibold text-[var(--blue)]'
                            : 'text-[var(--text-secondary)] hover:bg-[var(--surface-hover)] hover:text-[var(--text-primary)]'
                        }`}
                      >
                        <span className="flex min-w-0 items-center gap-2">
                          <span
                            aria-hidden="true"
                            className="flex h-4 w-4 shrink-0 items-center justify-end overflow-hidden rounded border border-[var(--border-primary)]"
                            style={{ backgroundColor: option.previewBg }}
                          >
                            <span
                              className="h-full w-1.5"
                              style={{ backgroundColor: option.previewAccent }}
                            />
                          </span>
                          <span className="truncate">{option.label}</span>
                        </span>
                        {active && <Check className="h-3.5 w-3.5 shrink-0 text-[var(--blue)]" />}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}
        </div>

        <button
          type="button"
          onClick={onOpenSuggestions}
          className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--surface-card)] px-2.5 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:bg-[var(--surface-hover)] hover:text-[var(--text-primary)] whitespace-nowrap shrink-0"
        >
          <MessageSquarePlus className="h-3.5 w-3.5" strokeWidth={1.8} />
          <span className="hidden md:inline">Sugestões</span>
        </button>

        <button
          type="button"
          onClick={onPrimaryAction}
          disabled={loading}
          className="inline-flex h-8 items-center gap-1.5 rounded-lg bg-[var(--accent-primary)] px-3.5 text-xs font-semibold text-white transition-colors hover:bg-[var(--accent-hover)] disabled:cursor-not-allowed disabled:opacity-55 whitespace-nowrap shrink-0"
        >
          <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} strokeWidth={1.9} />
          <span className="hidden sm:inline">{loading ? 'Consultando...' : 'Consultar'}</span>
        </button>
      </div>
    </header>
  );
}
