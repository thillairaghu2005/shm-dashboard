import { useState, type FormEvent } from 'react'
import { useNotification } from './useNotification'
import { usePressEffect } from './usePressEffect'

const TOTAL_BUDGET = 100
const OPTIMAL_SPLIT = { density: 50, ai: 30, manual: 20 }
const MOCK_COST_SAVINGS_BASE = 100000

export interface OptimizationResult {
  density: number
  ai: number
  manual: number
  detectionAccuracy: number
  costSavings: number
  inspectionTimeReduction: number
  anomalyRate: number
  message: string
}

export function useOptimization() {
  const { showNotification } = useNotification()
  const { pressed, trigger } = usePressEffect()

  const [density, setDensity] = useState(30)
  const [ai, setAi] = useState(30)
  const [manual, setManual] = useState(30)
  const [result, setResult] = useState<OptimizationResult | null>(null)

  const used = density + ai + manual
  const remaining = TOTAL_BUDGET - used
  const overBudget = remaining < 0

  const calculate = (e?: FormEvent) => {
    e?.preventDefault()

    if (used > TOTAL_BUDGET) {
      showNotification('Error: Budget exceeded! Please allocate a total of 100% or less.')
      return
    }

    const densityDev = Math.abs(density - OPTIMAL_SPLIT.density) / OPTIMAL_SPLIT.density
    const aiDev = Math.abs(ai - OPTIMAL_SPLIT.ai) / OPTIMAL_SPLIT.ai
    const manualDev = Math.abs(manual - OPTIMAL_SPLIT.manual) / OPTIMAL_SPLIT.manual

    const totalDeviation = densityDev * 0.5 + aiDev * 0.3 + manualDev * 0.2
    const overallEfficiency = Math.max(1.0 - Math.min(totalDeviation, 1.0), 0)

    const detectionAccuracy = Math.max(Math.round(95 * overallEfficiency * 0.8 + 15), 50)
    const costSavings = Math.round(MOCK_COST_SAVINGS_BASE * overallEfficiency * 0.8 + 20000)
    const inspectionTimeReduction = Math.round(75 * overallEfficiency)
    const anomalyRate = Math.round(detectionAccuracy * (1 - manual / 100))

    let message: string
    if (detectionAccuracy >= 90) {
      message = '🎯 MASTER ALLOCATION! Near-perfect balance for maximum efficiency and accuracy.'
    } else if (detectionAccuracy >= 80) {
      message = '✅ Excellent Allocation! High accuracy, but slight improvement possible in density/AI split.'
    } else if (detectionAccuracy >= 70) {
      message = '⚠️ Moderate Performance. Check that Sensor Density (50%) is the highest allocation.'
    } else {
      message = '🛑 Low Accuracy. Your allocation heavily favors manual work, reducing the benefit of the automated system.'
    }

    setResult({ density, ai, manual, detectionAccuracy, costSavings, inspectionTimeReduction, anomalyRate, message })
    trigger()
    showNotification(`Efficiency calculation complete. Accuracy: ${detectionAccuracy}%.`)
  }

  return {
    density,
    setDensity,
    ai,
    setAi,
    manual,
    setManual,
    remaining,
    overBudget,
    result,
    calculate,
    pressed,
  }
}
