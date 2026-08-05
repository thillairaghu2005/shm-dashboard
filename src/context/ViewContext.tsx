import { createContext, useCallback, useRef, useState, type ReactNode } from 'react'
import type { ViewId } from '../types'
import { useNotification } from '../hooks/useNotification'

interface ViewContextValue {
  activeView: ViewId
  setView: (view: ViewId, label: string) => void
  contentWrapperRef: React.RefObject<HTMLDivElement | null>
}

// eslint-disable-next-line react-refresh/only-export-components -- context object is consumed via useView()
export const ViewContext = createContext<ViewContextValue | null>(null)

const viewLabels: Record<ViewId, string> = {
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

export function ViewProvider({ children }: { children: ReactNode }) {
  const [activeView, setActiveView] = useState<ViewId>('dashboard')
  const { showNotification } = useNotification()
  const contentWrapperRef = useRef<HTMLDivElement | null>(null)

  const setView = useCallback(
    (view: ViewId, label?: string) => {
      setActiveView(view)
      if (contentWrapperRef.current) {
        contentWrapperRef.current.scrollTop = 0
      }
      showNotification(`Mapsd to: ${label ?? viewLabels[view]}`)
    },
    [showNotification],
  )

  return (
    <ViewContext.Provider value={{ activeView, setView, contentWrapperRef }}>
      {children}
    </ViewContext.Provider>
  )
}
