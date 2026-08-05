import type { DiagnosisResult, SymptomKey } from '../types'

export const symptomOptions: { value: SymptomKey; label: string }[] = [
  { value: 'wave_delay', label: 'High Time of Flight (Wave Delay)' },
  { value: 'attenuation', label: 'Excessive Signal Attenuation (Energy Loss)' },
  { value: 'echoes', label: 'Multiple Echoes/Reflections (Internal Voids)' },
  { value: 'low_pv', label: 'Low Pulse Velocity (Weak Concrete)' },
  { value: 'loss', label: 'Signal Loss/No Reception (Full Blockage)' },
]

export const diagnosisResults: Record<SymptomKey, DiagnosisResult> = {
  wave_delay: {
    title: 'Internal Crack or Delamination Suspected',
    cause:
      'The prolonged Time of Flight (TOF) indicates the wave traveled a longer, diffracted path around an internal crack or air-filled void.',
    action:
      'Action: Increase sensor density around the measurement area. Use the AI Classifier for a definitive prognosis. Prioritize non-contact visual inspection (drone/camera) of the external surface.',
  },
  attenuation: {
    title: 'Microcracking or High Void Content Detected',
    cause:
      'Excessive signal attenuation (loss of amplitude) suggests a high concentration of microcracks or excessive porosity within the concrete section.',
    action:
      'Action: Perform material sampling (core drill) for lab testing. Reduce external loading on the element temporarily. Monitor Pulse Velocity (PV) trend closely.',
  },
  echoes: {
    title: 'Internal Voids or Honeycombing Confirmed',
    cause:
      'Multiple reflections and scattering indicate the wave is encountering large internal boundaries, likely honeycombing or severe internal voids (poor compaction).',
    action:
      'Action: Use Ground Penetrating Radar (GPR) to map void locations. Plan injection of high-strength epoxy resin into the affected zone for stabilization.',
  },
  low_pv: {
    title: 'Substandard Concrete Strength/Quality',
    cause:
      'The Pulse Velocity (PV) is below the minimum threshold, suggesting weak concrete or severe widespread degradation (e.g., alkali-aggregate reaction or poor mix grade).',
    action:
      'Action: Perform Rebound Hammer test and core drilling for compressive strength testing. Plan for partial or full structural replacement if compressive strength is below design limits.',
  },
  loss: {
    title: 'Severe Discontinuity/Full Blockage',
    cause:
      'Total loss of the ultrasonic signal indicates a complete barrier to the wave path, likely a massive internal crack, large water pocket, or a severe material discontinuity.',
    action:
      'Action: IMMEDIATELY isolate the structural element (if critical). Re-position transducers using the indirect method for confirmation. Schedule immediate engineering assessment.',
  },
}
