import { AlertTriangle } from 'lucide-react'
import type { DiagnosisResult } from '../../types'

interface DiagnosisOutputProps {
  result: DiagnosisResult
}

export function DiagnosisOutput({ result }: DiagnosisOutputProps) {
  return (
    <div id="diagnosis-output" className="shm-panel p-6 flex flex-col gap-5">
      <div className="flex items-center gap-2">
        <AlertTriangle className="w-4 h-4 text-accent shrink-0" strokeWidth={1.75} aria-hidden="true" />
        <h3 id="diagnosis-title" className="text-base font-semibold text-fg">
          {result.title}
        </h3>
      </div>

      <div className="shm-well p-4 flex flex-col gap-1">
        <span className="font-secondary text-xs text-fg-muted">Likely structural cause</span>
        <p id="diagnosis-cause" className="text-sm sm:text-[0.9375rem] font-medium text-fg leading-relaxed">
          {result.cause}
        </p>
      </div>

      <div className="flex flex-col gap-1">
        <span className="font-secondary text-xs font-medium text-fg-muted">Recommended action</span>
        <p id="diagnosis-action" className="text-sm text-fg-secondary leading-relaxed">
          {result.action}
        </p>
      </div>
    </div>
  )
}
