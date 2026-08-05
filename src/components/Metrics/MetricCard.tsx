import { Clock, Droplet, FlaskConical, Gauge, Maximize2, Scan, ZapOff, type LucideIcon } from 'lucide-react'
import type { MetricId } from '../../types'
import type { MetricStatusResult } from '../../utils/metrics'

const metricIcons: Record<MetricId, LucideIcon> = {
  tof: Clock,
  pv: Gauge,
  attenuation: ZapOff,
  impedance: Scan,
  chlorine: Droplet,
  ph: FlaskConical,
  depth: Maximize2,
  temp: Clock,
}

interface MetricCardProps {
  id: MetricId
  label: string
  unit: string
  value: number
  status: MetricStatusResult
}

export function MetricCard({ id, label, unit, value, status }: MetricCardProps) {
  const Icon = metricIcons[id]

  return (
    <div id={`card-${id}`} className="neumorphic-card p-3 rounded-xl space-y-2">
      <Icon className="w-8 h-8 mx-auto metric-icon" />
      <p className="text-sm font-medium text-gray-500">{label}</p>
      <p id={`metric-${id}`} className={`text-xl font-bold ${status.valueClass}`}>
        {value}
        {unit}
      </p>
      <p id={`status-${id}`} className={`text-xs ${status.statusClass}`}>
        {status.statusText}
      </p>
    </div>
  )
}
