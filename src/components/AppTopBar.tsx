import { MessageSquarePlus, PanelLeft, RefreshCw, Search } from 'lucide-react';

interface AppTopBarProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  isLight: boolean;
  onToggleTheme: () => void;
  onToggleNav: () => void;
  onOpenSuggestions: () => void;
  onPrimaryAction: () => void;
  loading: boolean;
}

export function AppTopBar({
  searchQuery,
  onSearchChange,
  isLight,
  onToggleTheme,
  onToggleNav,
  onOpenSuggestions,
  onPrimaryAction,
  loading,
}: AppTopBarProps) {
  return (
    <header className="z-20 flex h-12 items-center gap-3 border-b border-[var(--border)] bg-[var(--surface)] px-3">
      <div className="flex flex-[0_0_44px] items-center lg:flex-[0_0_236px]">
        <button
          type="button"
          onClick={onToggleNav}
          aria-label="Minimizar navegação"
          title="Minimizar navegação"
          className="inline-grid h-8 w-8 place-items-center rounded-md border border-transparent text-[var(--muted)] transition-colors hover:border-[var(--border)] hover:bg-[var(--surface-hover)] hover:text-[var(--text)]"
        >
          <PanelLeft className="h-[17px] w-[17px]" strokeWidth={1.7} />
        </button>
      </div>

      <label className="relative flex max-w-[700px] flex-1 items-center text-[var(--muted)]">
        <Search className="pointer-events-none absolute left-3 h-4 w-4" strokeWidth={1.7} />
        <input
          type="search"
          aria-label="Pesquisar"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Pesquisar municípios, inscrições, parcelas ou tributos..."
          className="h-8 w-full rounded-[7px] border border-[var(--border)] bg-[var(--surface-raised)] pr-3 pl-[34px] text-[13px] text-[var(--text)] placeholder:text-[#a4b2c1] focus:border-[var(--blue)] focus:shadow-[0_0_0_2px_#3694ff2e] focus:outline-none"
        />
      </label>

      <div className="flex flex-none items-center justify-end gap-2.5 sm:flex-1">
        <button
          type="button"
          onClick={onToggleTheme}
          aria-label="Alternar tema"
          className="inline-flex h-[34px] items-center justify-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 text-[13px] text-[var(--muted)] transition-colors hover:bg-[var(--surface-hover)] hover:text-[var(--text)] whitespace-nowrap shrink-0"
        >
          <span className="hidden sm:inline">{isLight ? 'Diurno' : 'Noturno'}</span>
          <span
            aria-hidden="true"
            className={`inline-grid h-5 w-[35px] rounded-full p-0.5 transition-colors ${
              isLight
                ? 'place-items-center justify-items-start bg-[#91a1b1]'
                : 'place-items-center justify-items-end bg-[var(--orange)]'
            }`}
          >
            <span className="h-4 w-4 rounded-full bg-white" />
          </span>
        </button>

        <button
          type="button"
          onClick={onOpenSuggestions}
          className="inline-flex h-[34px] items-center justify-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 text-[13px] text-[var(--muted)] transition-colors hover:bg-[var(--surface-hover)] hover:text-[var(--text)] whitespace-nowrap shrink-0"
        >
          <MessageSquarePlus className="h-[15px] w-[15px]" strokeWidth={1.7} />
          <span className="hidden md:inline">Sugestões e Melhorias</span>
        </button>

        <button
          type="button"
          onClick={onPrimaryAction}
          disabled={loading}
          className="inline-flex h-[34px] items-center justify-center gap-2 rounded-lg border border-[var(--orange)] bg-[var(--orange)] px-3.5 text-[13px] font-semibold text-white transition-colors hover:border-[var(--orange-hover)] hover:bg-[var(--orange-hover)] disabled:cursor-not-allowed disabled:opacity-60 whitespace-nowrap shrink-0"
        >
          <RefreshCw className={`h-[15px] w-[15px] ${loading ? 'animate-spin' : ''}`} strokeWidth={1.9} />
          <span className="hidden sm:inline">{loading ? 'Consultando...' : 'Consultar'}</span>
        </button>
      </div>
    </header>
  );
}
