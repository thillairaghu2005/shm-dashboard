import {
  Clock,
  Droplet,
  FlaskConical,
  Gauge,
  Maximize2,
  Scan,
  Thermometer,
  ZapOff,
  type LucideIcon,
} from 'lucide-react'
import type { MetricId } from '../../types'
import type { MetricStatusResult } from '../../utils/metrics'
import { StatusBadge } from '../Shared/StatusBadge'

const metricIcons: Record<MetricId, LucideIcon> = {
  tof: Clock,
  pv: Gauge,
  attenuation: ZapOff,
  impedance: Scan,
  chlorine: Droplet,
  ph: FlaskConical,
  depth: Maximize2,
  temp: Thermometer,
}

interface MetricCardProps {
  id: MetricId
  label: string
  unit: string
  value: number
  thresholdHint: string
  status: MetricStatusResult
}

export function MetricCard({ id, label, unit, value, thresholdHint, status }: MetricCardProps) {
  const Icon = metricIcons[id]

  return (
    <article id={`card-${id}`} className="shm-panel p-5 flex flex-col gap-3">
      <div className="flex items-center justify-between gap-2">
        <span className="font-secondary text-xs font-medium text-fg-muted">{label}</span>
        <Icon className="w-4 h-4 text-fg-muted shrink-0" strokeWidth={1.75} aria-hidden="true" />
      </div>

      <p id={`metric-${id}`} className={`text-2xl font-semibold tracking-tight tabular-nums ${status.valueClass}`}>
        {value}
        {unit}
      </p>

      <div className="flex items-center justify-between gap-2 pt-0.5">
        <span id={`status-${id}`}>
          <StatusBadge tone={status.tone}>{status.statusText}</StatusBadge>
        </span>
        <span className="font-secondary text-[0.6875rem] text-fg-muted tabular-nums">
          {thresholdHint}
        </span>
      </div>
    </article>
  )
}
