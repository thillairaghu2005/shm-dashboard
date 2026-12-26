import { Calculator } from 'lucide-react'
import type { OptimizationResult, OptimizationTier } from '../../hooks/useOptimization'
import type { SemanticTone } from '../../types'
import { StatusBadge } from '../Shared/StatusBadge'

interface OptimizationOutputProps {
  result: OptimizationResult | null
}

const DEFAULT_MESSAGE =
  'Adjust the allocation sliders and calculate to evaluate simulated detection accuracy against the 50:30:20 benchmark.'

const tierMeta: Record<OptimizationTier, { label: string; tone: SemanticTone }> = {
  optimal: { label: 'Optimal split', tone: 'success' },
  strong: { label: 'Strong split', tone: 'success' },
  moderate: { label: 'Moderate', tone: 'warning' },
  low: { label: 'Low efficiency', tone: 'error' },
}

interface AllocationRow {
  id: string
  label: string
  actual: number
  target: number
}

export function OptimizationOutput({ result }: OptimizationOutputProps) {
  const rows: AllocationRow[] = [
    { id: 'vis-density-bar', label: 'Sensor density', actual: result?.density ?? 0, target: 50 },
    { id: 'vis-ai-bar', label: 'AI processing', actual: result?.ai ?? 0, target: 30 },
    { id: 'vis-manual-bar', label: 'Manual verification', actual: result?.manual ?? 0, target: 20 },
  ]

  const tier = result ? tierMeta[result.tier] : null

  return (
    <div id="optimization-output" className="shm-panel p-6 flex flex-col gap-6">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Calculator className="w-4 h-4 text-accent shrink-0" strokeWidth={1.75} aria-hidden="true" />
          <h2 className="text-base font-semibold text-fg">Efficiency results</h2>
        </div>
        {tier && <StatusBadge tone={tier.tone}>{tier.label}</StatusBadge>}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="shm-well p-4 flex flex-col gap-1">
          <span className="font-secondary text-xs text-fg-muted">Detection accuracy (simulated)</span>
          <span id="opt-accuracy" className="text-2xl font-semibold text-fg tabular-nums">
            {result ? `${result.detectionAccuracy}%` : '—'}
          </span>
        </div>
        <div className="shm-well p-4 flex flex-col gap-1">
          <span className="font-secondary text-xs text-fg-muted">Estimated cost savings (INR, mock)</span>
          <span id="opt-savings" className="text-2xl font-semibold text-fg tabular-nums">
            {result ? `₹ ${result.costSavings.toLocaleString()}` : '—'}
          </span>
        </div>
        <div className="shm-well p-4 flex flex-col gap-1">
          <span className="font-secondary text-xs text-fg-muted">Inspection time reduction</span>
          <span id="opt-reduction" className="text-2xl font-semibold text-fg tabular-nums">
            {result ? `${result.inspectionTimeReduction}%` : '—'}
          </span>
        </div>
        <div className="shm-well p-4 flex flex-col gap-1">
          <span className="font-secondary text-xs text-fg-muted">Anomaly detection rate</span>
          <span id="opt-rate" className="text-2xl font-semibold text-fg tabular-nums">
            {result ? `${result.anomalyRate}%` : '—'}
          </span>
        </div>
      </div>

      <div id="opt-visualization" className="flex flex-col gap-4">
        <div className="flex items-baseline justify-between gap-2">
          <h3 className="text-sm font-semibold text-fg">Allocation vs. target (50:30:20)</h3>
          <span className="font-secondary text-[0.6875rem] text-fg-muted">Vertical tick = target</span>
        </div>

        <div className="flex flex-col gap-3.5">
          {rows.map((row) => (
            <div key={row.id} className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between text-xs font-secondary">
                <span className="text-fg-secondary font-medium">{row.label}</span>
                <span className="text-fg-muted tabular-nums">
                  {row.actual}% actual / {row.target}% target
                </span>
              </div>
              <div className="relative h-2.5 w-full rounded-full bg-subtle overflow-visible">
                <div
                  id={row.id}
                  className="h-full rounded-full bg-accent transition-[width] duration-200"
                  style={{ width: `${Math.min(100, Math.max(0, row.actual))}%` }}
                />
                <span
                  aria-hidden="true"
                  className="absolute top-[-2px] bottom-[-2px] w-0.5 bg-fg/70 rounded-full"
                  style={{ left: `${row.target}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <p id="opt-message" className="text-sm text-fg-secondary leading-relaxed">
        {result?.message ?? DEFAULT_MESSAGE}
      </p>
    </div>
  )
}
