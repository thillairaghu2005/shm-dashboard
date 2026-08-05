import type { ScalogramResult, SignalType } from '../types'

export const signalTypeOptions: { value: SignalType; label: string }[] = [
  { value: 'healthy', label: 'Healthy Concrete (Fast TOF)' },
  { value: 'microcrack', label: 'Microcrack Detected (Wave Delay/Attenuation)' },
  { value: 'severe', label: 'Severe Flaw/Void (High Attenuation/Scattering)' },
]

export const scalogramResults: Record<SignalType, ScalogramResult> = {
  healthy: {
    prediction: 'Condition: HEALTHY CONCRETE',
    confidence: 98.5,
    colorClass: 'text-green-600',
    visualText: 'Clean, focused wave energy map.',
  },
  microcrack: {
    prediction: 'Condition: MICROCRACK DETECTED',
    confidence: 87.2,
    colorClass: 'text-yellow-600',
    visualText: 'Scattered, delayed high-frequency components.',
  },
  severe: {
    prediction: 'Condition: SEVERE FLAW/VOID',
    confidence: 94.1,
    colorClass: 'text-red-600',
    visualText: 'Major signal loss and energy scattering.',
  },
}
