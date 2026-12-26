import type { ScalogramResult, SignalType } from '../types'

export const signalTypeOptions: { value: SignalType; label: string }[] = [
  { value: 'healthy', label: 'Healthy Concrete (Fast TOF)' },
  { value: 'microcrack', label: 'Microcrack Detected (Wave Delay/Attenuation)' },
  { value: 'severe', label: 'Severe Flaw/Void (High Attenuation/Scattering)' },
]

export const scalogramResults: Record<SignalType, ScalogramResult> = {
  healthy: {
    prediction: 'Healthy Concrete',
    confidence: 98.5,
    colorClass: 'text-status-success',
    tone: 'success',
    visualText: 'Focused, continuous energy band along the direct carrier frequency.',
  },
  microcrack: {
    prediction: 'Microcrack Detected',
    confidence: 87.2,
    colorClass: 'text-status-warning',
    tone: 'warning',
    visualText: 'Delayed energy arrival with scattered high-frequency sidebands.',
  },
  severe: {
    prediction: 'Severe Flaw / Void',
    confidence: 94.1,
    colorClass: 'text-status-error',
    tone: 'error',
    visualText: 'Pronounced signal attenuation and fragmented energy distribution.',
  },
}
