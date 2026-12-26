import { useState } from 'react'
import { ChevronDown, ChevronUp, HelpCircle } from 'lucide-react'
import { guides } from '../../data/guides'
import type { ViewId } from '../../types'

interface ViewHeaderProps {
  title: string
  description?: string
  viewId: ViewId
}

export function ViewHeader({ title, description, viewId }: ViewHeaderProps) {
  const [guideOpen, setGuideOpen] = useState(false)
  const guideId = `guide-panel-${viewId}`

  return (
    <header className="flex flex-col gap-3">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex flex-col gap-1.5 min-w-0 max-w-3xl">
          <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-fg leading-tight">
            {title}
          </h1>
          {description && (
            <p className="text-sm sm:text-[0.9375rem] text-fg-secondary leading-relaxed">
              {description}
            </p>
          )}
        </div>

        <button
          type="button"
          onClick={() => setGuideOpen((prev) => !prev)}
          aria-expanded={guideOpen}
          aria-controls={guideId}
          className="shm-btn-secondary px-3 py-2 text-sm shrink-0"
        >
          <HelpCircle className="w-4 h-4 text-fg-secondary" strokeWidth={1.75} />
          <span>Guide</span>
          {guideOpen ? (
            <ChevronUp className="w-3.5 h-3.5 text-fg-muted" strokeWidth={1.75} />
          ) : (
            <ChevronDown className="w-3.5 h-3.5 text-fg-muted" strokeWidth={1.75} />
          )}
        </button>
      </div>

      {guideOpen && (
        <div
          id={guideId}
          role="region"
          aria-label={`${title} guide`}
          className="shm-well px-4 py-3 text-sm text-fg-secondary leading-relaxed max-w-3xl"
        >
          {guides[viewId]}
        </div>
      )}
    </header>
  )
}
