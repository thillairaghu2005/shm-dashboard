import type { ComponentType } from 'react'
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
} from 'lucide-react'
import { useView } from '../../hooks/useView'
import type { ViewId } from '../../types'

interface NavItem {
  viewId: ViewId
  label: string
  icon: ComponentType<{ className?: string }>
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
      id={item.id}
      className={`sidebar-link${isActive ? ' active' : ''}`}
      data-view-id={item.viewId}
      onClick={() => setView(item.viewId, item.label)}
    >
      <Icon className="w-5 h-5 mr-3" />
      {item.label}
    </button>
  )
}

export function Sidebar() {
  return (
    <nav id="sidebar" className="hidden lg:block">
      <h3 className="text-xs font-bold uppercase text-gray-500 mb-4">Core Modules</h3>
      {coreModules.map((item) => (
        <NavButton key={item.viewId} item={item} />
      ))}

      <div className="h-px bg-gray-300 my-4 mx-2" />

      <h3 className="text-xs font-bold uppercase text-gray-500 mb-4">Support &amp; Tools</h3>
      {supportTools.map((item) => (
        <NavButton key={item.viewId} item={item} />
      ))}
    </nav>
  )
}
