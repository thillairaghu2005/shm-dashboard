import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { useSimulation } from './useSimulation'
import { useNotification } from './useNotification'
import { usePressEffect } from './usePressEffect'
import { analyzeStructuralRisk } from '../utils/riskAssessment'
import type { RiskFormValues, RiskResult } from '../types'

export function useRiskAssessment() {
  const { riskTof, riskPv, riskAttenuation, riskChlorine, riskPh, instantSimVersion } = useSimulation()
  const { showNotification } = useNotification()
  const { pressed, trigger } = usePressEffect()
  const [result, setResult] = useState<RiskResult | null>(null)

  const { register, handleSubmit, setValue } = useForm<RiskFormValues>({
    defaultValues: {
      structure: 'pillar',
      mixGrade: 'm20',
      tof: riskTof,
      pv: riskPv,
      attenuation: riskAttenuation,
      chlorineRisk: riskChlorine,
      phRisk: riskPh,
      thickness: 30,
      crackWidth: 0.2,
      coverDepth: 25,
      repairCost: 15000,
    },
  })

  // Whenever a Live NDT Data reading (or coverage scenario) is simulated, mirror those
  // values into this form exactly like the original directly assigned .value on these inputs.
  useEffect(() => {
    setValue('tof', riskTof)
    setValue('pv', riskPv)
    setValue('attenuation', riskAttenuation)
    setValue('chlorineRisk', riskChlorine)
    setValue('phRisk', riskPh)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [instantSimVersion])

  const onSubmit = handleSubmit((values) => {
    const riskResult = analyzeStructuralRisk(values)
    setResult(riskResult)
    trigger()
    showNotification(`Risk Analysis complete. Condition: ${riskResult.grade}. Risk: ${riskResult.score}%.`)
  })

  return { register, onSubmit, result, pressed }
}
