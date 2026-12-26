import { createContext, useCallback, useEffect, useRef, useState, type ReactNode } from 'react'
import type { ViewId } from '../types'
import { useNotification } from '../hooks/useNotification'

const VIEW_LABELS: Record<ViewId, string> = {
  dashboard: 'Dashboard',
  metrics: 'Live NDT Data',
  'wave-analyzer': 'Wave Analyzer',
  'coverage-map': 'Coverage Map',
  'risk-planner': 'Risk & Planner',
  'ai-diagnosis': 'AI Diagnostics',
  optimization: 'Optimization',
  library: 'Research Library',
  chatbot: 'Expert Chat',
}

const VALID_VIEWS = new Set<string>(Object.keys(VIEW_LABELS))

function readViewFromHash(): ViewId {
  if (typeof window === 'undefined') return 'dashboard'
  const raw = window.location.hash.replace(/^#\/?/, '').trim()
  return VALID_VIEWS.has(raw) ? (raw as ViewId) : 'dashboard'
}

interface ViewContextValue {
  activeView: ViewId
  activeLabel: string
  setView: (view: ViewId, label?: string, options?: { silent?: boolean }) => void
  contentWrapperRef: React.RefObject<HTMLDivElement | null>
  mobileNavOpen: boolean
  setMobileNavOpen: (open: boolean) => void
  toggleMobileNav: () => void
}

// eslint-disable-next-line react-refresh/only-export-components -- context object is consumed via useView()
export const ViewContext = createContext<ViewContextValue | null>(null)

export function ViewProvider({ children }: { children: ReactNode }) {
  const [activeView, setActiveView] = useState<ViewId>(readViewFromHash)
  const [mobileNavOpen, setMobileNavOpen] = useState(false)
  const { showNotification } = useNotification()
  const contentWrapperRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    const label = VIEW_LABELS[activeView]
    document.title = activeView === 'dashboard' ? 'Ultrasonic SHM Dashboard' : `${label} — Ultrasonic SHM Dashboard`
  }, [activeView])

  useEffect(() => {
    const handleHashChange = () => {
      const next = readViewFromHash()
      setActiveView(next)
      setMobileNavOpen(false)
    }
    window.addEventListener('hashchange', handleHashChange)
    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [])

  const setView = useCallback(
    (view: ViewId, label?: string, options?: { silent?: boolean }) => {
      const nextLabel = label ?? VIEW_LABELS[view]
      setActiveView(view)
      setMobileNavOpen(false)

      const targetHash = view === 'dashboard' ? '#dashboard' : `#${view}`
      if (window.location.hash !== targetHash) {
        window.history.pushState(null, '', targetHash)
      }

      if (contentWrapperRef.current) {
        contentWrapperRef.current.scrollTop = 0
      }
      window.scrollTo({ top: 0, behavior: 'auto' })

      if (options?.silent === false) {
        showNotification(`Switched to ${nextLabel}`)
      }
    },
    [showNotification],
  )

  const toggleMobileNav = useCallback(() => {
    setMobileNavOpen((prev) => !prev)
  }, [])

  return (
    <ViewContext.Provider
      value={{
        activeView,
        activeLabel: VIEW_LABELS[activeView],
        setView,
        contentWrapperRef,
        mobileNavOpen,
        setMobileNavOpen,
        toggleMobileNav,
      }}
    >
      {children}
    </ViewContext.Provider>
  )
}
