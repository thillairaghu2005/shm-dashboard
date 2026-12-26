import { useEffect, type ComponentType } from 'react'
import {
  Activity,
  Bot,
  GitBranchPlus,
  LayoutDashboard,
  Library,
  Map,
  MessageCircle,
  ShieldHalf,
  TrendingUp,
  X,
} from 'lucide-react'
import { useView } from '../../hooks/useView'
import type { ViewId } from '../../types'

interface NavItem {
  viewId: ViewId
  label: string
  icon: ComponentType<{ className?: string; strokeWidth?: number }>
  id?: string
}

const coreModules: NavItem[] = [
  { viewId: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { viewId: 'metrics', label: 'Live NDT Data', icon: Activity, id: 'metrics-sidebar-link' },
  { viewId: 'wave-analyzer', label: 'Wave Analyzer', icon: GitBranchPlus },
  { viewId: 'coverage-map', label: 'Coverage Map', icon: Map },
  { viewId: 'risk-planner', label: 'Risk & Planner', icon: ShieldHalf },
  { viewId: 'ai-diagnosis', label: 'AI Diagnostics', icon: Bot },
  { viewId: 'optimization', label: 'Optimization', icon: TrendingUp },
]

const supportTools: NavItem[] = [
  { viewId: 'library', label: 'Research Library', icon: Library },
  { viewId: 'chatbot', label: 'Expert Chat', icon: MessageCircle },
]

function NavButton({ item }: { item: NavItem }) {
  const { activeView, setView } = useView()
  const isActive = activeView === item.viewId
  const Icon = item.icon

  return (
    <button
      type="button"
      id={item.id}
      className={`sidebar-link${isActive ? ' active' : ''}`}
      data-view-id={item.viewId}
      aria-current={isActive ? 'page' : undefined}
      onClick={() => setView(item.viewId, item.label)}
    >
      <Icon className="w-[1.125rem] h-[1.125rem] shrink-0" strokeWidth={1.75} />
      <span className="truncate">{item.label}</span>
    </button>
  )
}

function NavGroups() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-1">
        <p className="px-3 pb-1 font-secondary text-xs font-medium text-fg-muted">
          Core modules
        </p>
        {coreModules.map((item) => (
          <NavButton key={item.viewId} item={item} />
        ))}
      </div>

      <div className="flex flex-col gap-1">
        <p className="px-3 pb-1 font-secondary text-xs font-medium text-fg-muted">
          Reference &amp; support
        </p>
        {supportTools.map((item) => (
          <NavButton key={item.viewId} item={item} />
        ))}
      </div>
    </div>
  )
}

export function Sidebar() {
  const { mobileNavOpen, setMobileNavOpen } = useView()

  useEffect(() => {
    if (!mobileNavOpen) return
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMobileNavOpen(false)
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [mobileNavOpen, setMobileNavOpen])

  return (
    <>
      <aside
        id="sidebar"
        aria-label="Primary navigation"
        className="hidden lg:block w-60 shrink-0 px-4 py-6 sticky top-16 h-[calc(100vh-4rem)] overflow-y-auto"
      >
        <NavGroups />
      </aside>

      {mobileNavOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden flex"
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
        >
          <button
            type="button"
            aria-label="Close navigation overlay"
            className="mobile-drawer-backdrop fixed inset-0 bg-fg/40 cursor-default"
            onClick={() => setMobileNavOpen(false)}
          />
          <aside
            id="mobile-sidebar"
            className="mobile-drawer relative z-10 w-72 max-w-[85vw] h-full bg-surface shadow-[var(--shadow-overlay)] px-4 py-5 overflow-y-auto flex flex-col gap-5"
          >
            <div className="flex items-center justify-between px-2">
              <span className="font-secondary text-sm font-semibold text-fg">Navigation</span>
              <button
                type="button"
                aria-label="Close navigation menu"
                className="shm-btn-ghost p-1.5"
                onClick={() => setMobileNavOpen(false)}
              >
                <X className="w-4 h-4" strokeWidth={1.75} />
              </button>
            </div>
            <NavGroups />
          </aside>
        </div>
      )}
    </>
  )
}
