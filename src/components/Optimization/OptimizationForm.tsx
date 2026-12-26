import type { FormEvent } from 'react'
import { StatusBadge } from '../Shared/StatusBadge'

interface OptimizationFormProps {
  density: number
  setDensity: (value: number) => void
  ai: number
  setAi: (value: number) => void
  manual: number
  setManual: (value: number) => void
  used: number
  remaining: number
  overBudget: boolean
  onSubmit: (e: FormEvent) => void
  pressed: boolean
}

export function OptimizationForm({
  density,
  setDensity,
  ai,
  setAi,
  manual,
  setManual,
  used,
  remaining,
  overBudget,
  onSubmit,
  pressed,
}: OptimizationFormProps) {
  const remainingTone = overBudget ? 'error' : remaining === 0 ? 'success' : 'warning'
  const remainingLabel = overBudget
    ? `Over by ${Math.abs(remaining)}%`
    : remaining === 0
      ? 'Fully allocated'
      : `${remaining}% unallocated`

  return (
    <div className="shm-panel p-6 flex flex-col gap-5">
      <h2 className="text-base font-semibold text-fg">Allocate inspection budget (%)</h2>

      <form id="optimization-form" onSubmit={onSubmit} className="flex flex-col gap-5">
        <div className="flex flex-col gap-2">
          <label htmlFor="budget-density" className="flex items-center justify-between gap-2 text-sm">
            <span className="font-secondary font-medium text-fg-secondary">Sensor placement density</span>
            <span id="val-density" className="font-secondary font-semibold text-fg tabular-nums">
              {density}%
            </span>
          </label>
          <input
            type="range"
            id="budget-density"
            value={density}
            min={0}
            max={100}
            onChange={(e) => setDensity(parseInt(e.target.value, 10))}
            className="shm-range"
          />
          <span className="font-secondary text-xs text-fg-muted">Target benchmark: 50%</span>
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="budget-ai" className="flex items-center justify-between gap-2 text-sm">
            <span className="font-secondary font-medium text-fg-secondary">AI processing (CNN analysis)</span>
            <span id="val-ai" className="font-secondary font-semibold text-fg tabular-nums">
              {ai}%
            </span>
          </label>
          <input
            type="range"
            id="budget-ai"
            value={ai}
            min={0}
            max={100}
            onChange={(e) => setAi(parseInt(e.target.value, 10))}
            className="shm-range"
          />
          <span className="font-secondary text-xs text-fg-muted">Target benchmark: 30%</span>
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="budget-manual" className="flex items-center justify-between gap-2 text-sm">
            <span className="font-secondary font-medium text-fg-secondary">Manual verification &amp; reports</span>
            <span id="val-manual" className="font-secondary font-semibold text-fg tabular-nums">
              {manual}%
            </span>
          </label>
          <input
            type="range"
            id="budget-manual"
            value={manual}
            min={0}
            max={100}
            onChange={(e) => setManual(parseInt(e.target.value, 10))}
            className="shm-range"
          />
          <span className="font-secondary text-xs text-fg-muted">Target benchmark: 20%</span>
        </div>

        <div className="shm-well p-4 flex items-center justify-between gap-3">
          <div className="flex flex-col gap-0.5">
            <span className="font-secondary text-xs text-fg-muted">Remaining budget</span>
            <span
              id="remaining-budget"
              className={`text-xl font-semibold tabular-nums ${overBudget ? 'text-status-error' : 'text-fg'}`}
            >
              {overBudget ? `-${Math.abs(remaining)}%` : `${remaining}%`}
            </span>
          </div>
          <div className="flex flex-col items-end gap-1">
            <StatusBadge tone={remainingTone}>{remainingLabel}</StatusBadge>
            <span className="font-secondary text-[0.6875rem] text-fg-muted tabular-nums">
              {used}% / 100% used
            </span>
          </div>
        </div>

        <button
          type="submit"
          id="optimize-btn"
          disabled={overBudget}
          className={`shm-btn-primary w-full py-2.5 text-sm${pressed ? ' scale-[0.99]' : ''}`}
        >
          Calculate Detection Accuracy
        </button>
      </form>
    </div>
  )
}
