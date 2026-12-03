import {
  ArrowLeftRight,
  BarChart3,
  BookOpen,
  ClipboardList,
  Download,
  GitFork,
  LayoutGrid,
  PanelLeft,
  ShieldCheck,
} from 'lucide-react';

export type NavTabId =
  | 'workspace'
  | 'dashboard'
  | 'consultas'
  | 'arquitetura'
  | 'download'
  | 'migrar'
  | 'auditoria'
  | 'metricas';

interface NavItem {
  id: NavTabId;
  label: string;
  icon: typeof LayoutGrid;
}

const PRIMARY_ITEMS: NavItem[] = [
  { id: 'workspace', label: 'Pagamento de Guias', icon: LayoutGrid },
  { id: 'dashboard', label: 'Dashboard', icon: BarChart3 },
  { id: 'consultas', label: 'Consultas', icon: ClipboardList },
  { id: 'arquitetura', label: 'Arquitetura', icon: GitFork },
  { id: 'download', label: 'Download', icon: Download },
  { id: 'migrar', label: 'Migrar', icon: ArrowLeftRight },
  { id: 'auditoria', label: 'Auditoria', icon: ShieldCheck },
];

const SECONDARY_ITEMS: NavItem[] = [
  { id: 'metricas', label: 'Métricas', icon: BookOpen },
];

interface AppSidebarProps {
  activeTab: NavTabId;
  onSelectTab: (tab: NavTabId) => void;
  collapsed: boolean;
  onToggleCollapse: () => void;
}

export function AppSidebar({
  activeTab,
  onSelectTab,
  collapsed,
  onToggleCollapse,
}: AppSidebarProps) {
  function renderItem(item: NavItem) {
    const Icon = item.icon;
    const isActive = activeTab === item.id;
    return (
      <button
        key={item.id}
        type="button"
        onClick={() => onSelectTab(item.id)}
        aria-current={isActive ? 'page' : undefined}
        title={collapsed ? item.label : undefined}
        className={`flex min-h-[37px] items-center gap-3 rounded-[7px] border px-2.5 text-left text-[14px] transition-colors whitespace-nowrap ${
          collapsed ? 'justify-center px-0' : ''
        } ${
          isActive
            ? 'border-[var(--blue-border)] bg-[var(--blue-bg)] font-semibold text-[var(--blue)]'
            : 'border-transparent bg-transparent text-[var(--text)] hover:bg-[var(--surface-hover)]'
        }`}
      >
        <Icon
          className={`h-[17px] w-[17px] shrink-0 ${
            isActive ? 'text-[var(--blue)]' : 'text-[var(--muted)]'
          }`}
          strokeWidth={1.7}
        />
        {!collapsed && <span className="truncate">{item.label}</span>}
      </button>
    );
  }

  return (
    <aside
      aria-label="Navegação principal"
      className={`flex min-h-0 flex-col border-r border-[var(--border)] bg-[var(--surface)] pb-3 pt-3.5 ${
        collapsed ? 'px-2' : 'px-2.5'
      }`}
    >
      {!collapsed && (
        <p className="mx-2 mb-2 text-[12px] font-semibold tracking-[0.04em] text-[var(--muted)] uppercase">
          Navegação
        </p>
      )}

      <nav className="grid gap-0.5">{PRIMARY_ITEMS.map(renderItem)}</nav>

      <div className="mx-1 mt-3 mb-2 h-px bg-[var(--border)]" />

      <nav className="grid gap-0.5">{SECONDARY_ITEMS.map(renderItem)}</nav>

      <div className="flex-1" />

      <button
        type="button"
        onClick={onToggleCollapse}
        title={collapsed ? 'Expandir menu' : undefined}
        className={`flex min-h-[37px] items-center gap-3 rounded-[7px] border border-transparent px-2.5 text-[12px] text-[var(--muted)] transition-colors hover:bg-[var(--surface-hover)] hover:text-[var(--text)] whitespace-nowrap ${
          collapsed ? 'justify-center px-0' : ''
        }`}
      >
        <PanelLeft className="h-[17px] w-[17px] shrink-0" strokeWidth={1.7} />
        {!collapsed && <span>Minimizar menu</span>}
      </button>
    </aside>
  );
}
