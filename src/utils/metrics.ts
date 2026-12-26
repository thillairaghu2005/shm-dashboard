import type { DerivedMetrics, MetricId, SemanticTone } from '../types'

const BASE_PV = 4.0
const BASE_TOF = 60

function safeNumber(value: number, fallback: number): number {
  return Number.isFinite(value) ? value : fallback
}

/** Deterministic derived-metric simulation matching the original formula behavior. */
export function computeDerivedMetrics(
  tofIn: number,
  pvIn: number,
  attenuationIn: number,
): DerivedMetrics {
  const tof = Math.max(0, safeNumber(tofIn, BASE_TOF))
  const pv = Math.max(0, safeNumber(pvIn, BASE_PV))
  const attenuation = Math.max(0, safeNumber(attenuationIn, 8))

  const tofPenalty = Math.max(0, tof - BASE_TOF) * 0.5
  const pvPenalty = Math.max(0, BASE_PV - pv) * 5
  const totalPenalty = tofPenalty + pvPenalty + (attenuation - 10) * 1.5

  const impedance = Math.min(Math.max(10 + totalPenalty * 2, 5), 95)
  const depth = Math.max(0, totalPenalty * 0.05)

  return {
    tof,
    pv,
    attenuation,
    impedance,
    chlorine: 0.08,
    ph: 12.0,
    depth,
    temp: 28.5,
  }
}

export function roundMetricValue(metricId: MetricId, value: number): number {
  return parseFloat(value.toFixed(metricId === 'chlorine' ? 2 : 1))
}

const BAD_HIGH_IDS = new Set<MetricId>(['tof', 'attenuation', 'chlorine', 'depth', 'impedance'])
const BAD_LOW_IDS = new Set<MetricId>(['pv', 'ph'])

export interface MetricStatusResult {
  statusClass: string
  statusText: string
  valueClass: string
  tone: SemanticTone
}

export function getMetricStatus(
  metricId: MetricId,
  value: number,
  minOptimal: number,
  maxOptimal: number,
): MetricStatusResult {
  let tone: SemanticTone = 'success'
  let statusText = 'Optimal'

  if (BAD_HIGH_IDS.has(metricId)) {
    if (value > maxOptimal) {
      tone = 'error'
      statusText =
        metricId === 'chlorine'
          ? 'High corrosion risk'
          : metricId === 'impedance'
            ? 'High mismatch'
            : 'High risk'
    } else if (value > minOptimal) {
      tone = 'warning'
      statusText =
        metricId === 'chlorine'
          ? 'Caution'
          : metricId === 'impedance'
            ? 'Moderate mismatch'
            : 'Caution'
    } else {
      statusText =
        metricId === 'chlorine'
          ? 'Negligible risk'
          : metricId === 'impedance'
            ? 'Minimal mismatch'
            : 'Optimal'
    }
  } else if (BAD_LOW_IDS.has(metricId)) {
    if (value < minOptimal) {
      tone = 'error'
      statusText = metricId === 'ph' ? 'Carbonation risk' : 'Poor quality'
    } else if (value < maxOptimal) {
      tone = 'warning'
      statusText = metricId === 'ph' ? 'Marginal' : 'Acceptable'
    } else {
      statusText = metricId === 'ph' ? 'High alkalinity' : 'Excellent'
    }
  }

  if (metricId === 'temp') {
    tone = 'neutral'
    statusText = 'Stable'
  }

  const classByTone: Record<SemanticTone, string> = {
    success: 'text-status-success',
    warning: 'text-status-warning',
    error: 'text-status-error',
    info: 'text-status-info',
    neutral: 'text-fg-secondary',
  }

  return {
    tone,
    statusClass: classByTone[tone],
    statusText,
    valueClass: 'text-fg',
  }
}

export interface MetricCardConfig {
  id: MetricId
  label: string
  unit: string
  minOptimal: number
  maxOptimal: number
  thresholdHint: string
}

export const metricCardConfigs: MetricCardConfig[] = [
  { id: 'tof', label: 'Time of Flight (TOF)', unit: ' μs', minOptimal: 80, maxOptimal: 120, thresholdHint: 'Optimal ≤ 80 μs' },
  { id: 'pv', label: 'Pulse Velocity (PV)', unit: ' km/s', minOptimal: 3.8, maxOptimal: 4.5, thresholdHint: 'Optimal ≥ 4.5 km/s' },
  { id: 'attenuation', label: 'Signal Attenuation', unit: ' dB', minOptimal: 10, maxOptimal: 18, thresholdHint: 'Optimal ≤ 10 dB' },
  { id: 'impedance', label: 'Impedance Mismatch', unit: '%', minOptimal: 10, maxOptimal: 50, thresholdHint: 'Optimal ≤ 10%' },
  { id: 'chlorine', label: 'Chlorine Ion Conc.', unit: '%', minOptimal: 0.1, maxOptimal: 0.4, thresholdHint: 'Optimal ≤ 0.1%' },
  { id: 'ph', label: 'Concrete pH Level', unit: '', minOptimal: 9.5, maxOptimal: 11.5, thresholdHint: 'Optimal ≥ 11.5' },
  { id: 'depth', label: 'Est. Crack Depth', unit: ' mm', minOptimal: 0.5, maxOptimal: 2.0, thresholdHint: 'Optimal ≤ 0.5 mm' },
  { id: 'temp', label: 'Ambient Temp.', unit: ' °C', minOptimal: 10, maxOptimal: 35, thresholdHint: 'Reference baseline' },
]
