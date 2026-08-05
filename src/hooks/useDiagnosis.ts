import { useState } from 'react'
import { useNotification } from './useNotification'
import { usePressEffect } from './usePressEffect'
import { diagnosisResults } from '../data/diagnosis'
import type { DiagnosisResult, SymptomKey } from '../types'

const initialResult: DiagnosisResult = {
  title: 'AI Anomaly Report',
  cause: 'Awaiting Simulation...',
  action: "Select an anomaly and click 'Run AI Signal Analysis' to see immediate mitigation steps.",
}

export function useDiagnosis() {
  const { showNotification } = useNotification()
  const { pressed, trigger } = usePressEffect()
  const [symptom, setSymptom] = useState<SymptomKey>('wave_delay')
  const [result, setResult] = useState<DiagnosisResult>(initialResult)

  const runDiagnosis = () => {
    setResult(diagnosisResults[symptom])
    trigger()
    showNotification(`Diagnosis complete for: ${symptom.replace('_', ' ')}!`)
  }

  return { symptom, setSymptom, result, runDiagnosis, pressed }
}
