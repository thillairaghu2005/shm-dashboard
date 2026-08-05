import type { DerivedMetrics, MetricId } from '../types'

const BASE_PV = 4.0
const BASE_TOF = 60

/** Mirrors the original runInstantSimulation() derived-metric math. */
export function computeDerivedMetrics(
  tofIn: number,
  pvIn: number,
  attenuationIn: number,
): DerivedMetrics {
  const tofPenalty = Math.max(0, tofIn - BASE_TOF) * 0.5
  const pvPenalty = Math.max(0, BASE_PV - pvIn) * 5
  const totalPenalty = tofPenalty + pvPenalty + (attenuationIn - 10) * 1.5

  const impedance = Math.min(Math.max(10 + totalPenalty * 2, 5), 95)
  const depth = Math.max(0, totalPenalty * 0.05)

  return {
    tof: tofIn,
    pv: pvIn,
    attenuation: attenuationIn,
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
}

/** Mirrors the original updateMetricStatus() DOM-mutation function as a pure calculation. */
export function getMetricStatus(
  metricId: MetricId,
  value: number,
  minOptimal: number,
  maxOptimal: number,
): MetricStatusResult {
  let statusClass = 'text-green-600'
  let statusText = 'Status: Optimal'

  if (BAD_HIGH_IDS.has(metricId)) {
    if (value > maxOptimal) {
      statusClass = 'text-red-600'
      statusText =
        metricId === 'chlorine'
          ? 'Risk: High Corrosion'
          : metricId === 'impedance'
            ? 'Flaw: High Mismatch'
            : 'Status: High Risk'
    } else if (value > minOptimal) {
      statusClass = 'text-yellow-600'
      statusText =
        metricId === 'chlorine'
          ? 'Risk: Caution'
          : metricId === 'impedance'
            ? 'Flaw: Moderate Mismatch'
            : 'Status: Caution/Alert'
    } else {
      statusText =
        metricId === 'chlorine'
          ? 'Risk: Negligible'
          : metricId === 'impedance'
            ? 'Flaw: Minimal Mismatch'
            : 'Status: Optimal'
    }
  } else if (BAD_LOW_IDS.has(metricId)) {
    if (value < minOptimal) {
      statusClass = 'text-red-600'
      statusText = metricId === 'ph' ? 'Risk: Carbonation' : 'Rating: Poor Quality'
    } else if (value < maxOptimal) {
      statusClass = 'text-yellow-600'
      statusText = metricId === 'ph' ? 'Risk: Marginal' : 'Rating: Acceptable'
    } else {
      statusText = metricId === 'ph' ? 'Risk: High Alkalinity' : 'Rating: Excellent'
    }
  }

  if (metricId === 'temp') statusText = 'Trend: Stable'

  return { statusClass, statusText, valueClass: statusClass.replace('-600', '-700') }
}

export interface MetricCardConfig {
  id: MetricId
  label: string
  unit: string
  minOptimal: number
  maxOptimal: number
}

export const metricCardConfigs: MetricCardConfig[] = [
  { id: 'tof', label: 'Time of Flight (TOF)', unit: ' μs', minOptimal: 80, maxOptimal: 120 },
  { id: 'pv', label: 'Pulse Velocity (PV)', unit: ' km/s', minOptimal: 3.8, maxOptimal: 4.5 },
  { id: 'attenuation', label: 'Signal Attenuation', unit: ' dB', minOptimal: 10, maxOptimal: 18 },
  {
    id: 'impedance',
    label: 'Acoustic Impedance Mismatch',
    unit: '%',
    minOptimal: 10,
    maxOptimal: 50,
  },
  { id: 'chlorine', label: 'Chlorine Ion Conc.', unit: '%', minOptimal: 0.1, maxOptimal: 0.4 },
  { id: 'ph', label: 'Concrete pH Level', unit: '', minOptimal: 9.5, maxOptimal: 11.5 },
  { id: 'depth', label: 'Crack Depth Estimate', unit: ' mm', minOptimal: 0.5, maxOptimal: 2.0 },
]
