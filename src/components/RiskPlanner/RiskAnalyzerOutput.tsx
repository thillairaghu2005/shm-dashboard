import { AlertTriangle, Target } from 'lucide-react'
import type { RiskResult } from '../../types'
import { StatusBadge } from '../Shared/StatusBadge'

interface RiskAnalyzerOutputProps {
  result: RiskResult | null
}

export function RiskAnalyzerOutput({ result }: RiskAnalyzerOutputProps) {
  if (!result) {
    return (
      <div
        id="initial-output-placeholder"
        className="shm-panel p-8 flex flex-col items-center justify-center text-center gap-3 min-h-[280px]"
      >
        <Target className="w-6 h-6 text-fg-muted" strokeWidth={1.75} aria-hidden="true" />
        <p className="text-sm font-medium text-fg">No risk assessment generated yet</p>
        <p className="text-sm text-fg-secondary max-w-xs">
          Submit structural and ultrasonic parameters to compute a condition grade and priority repair estimate.
        </p>
      </div>
    )
  }

  return (
    <div id="demo-output" className="shm-panel p-6 flex flex-col gap-5">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <AlertTriangle className="w-4 h-4 text-accent shrink-0" strokeWidth={1.75} aria-hidden="true" />
          <h3 className="text-base font-semibold text-fg">Assessment output</h3>
        </div>
        <StatusBadge tone={result.tone}>{result.grade}</StatusBadge>
      </div>

      <div className="shm-well p-4 flex flex-col gap-1">
        <span className="font-secondary text-xs text-fg-muted">Overall structural risk score</span>
        <span id="output-risk" className={`text-3xl font-semibold tracking-tight tabular-nums ${result.colorClass}`}>
          {result.score}%
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="shm-well p-4 flex flex-col gap-1">
          <span className="font-secondary text-xs text-fg-muted">Condition grade</span>
          <span id="output-grade" className={`text-lg font-semibold ${result.colorClass}`}>
            {result.grade}
          </span>
        </div>
        <div className="shm-well p-4 flex flex-col gap-1">
          <span className="font-secondary text-xs text-fg-muted">Est. crack depth</span>
          <span id="output-depth" className="text-lg font-semibold text-fg tabular-nums">
            {result.expectedDepthCm.toFixed(2)} cm
          </span>
        </div>
      </div>

      <div className="shm-well p-4 flex flex-col gap-1">
        <span className="font-secondary text-xs text-fg-muted">Priority repair estimate (simulated)</span>
        <span id="output-cost" className="text-xl font-semibold text-fg tabular-nums">
          ₹ {result.repairPriorityCost.toLocaleString()}
        </span>
      </div>
    </div>
  )
}
