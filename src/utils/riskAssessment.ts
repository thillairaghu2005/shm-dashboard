import type { RiskFormValues, RiskResult } from '../types'

/** Mirrors the original analyzeStructuralRisk() scoring logic as a pure calculation. */
export function analyzeStructuralRisk(values: RiskFormValues): RiskResult {
  const { tof, pv, attenuation, thickness, crackWidth, repairCost, mixGrade, chlorineRisk, phRisk, coverDepth } =
    values

  let conditionGrade: string
  let riskScore = 0

  // 1. Base PV Assessment (30 points max)
  if (pv >= 4.0) {
    riskScore += 10
    conditionGrade = 'Excellent (A)'
  } else if (pv >= 3.5) {
    riskScore += 30
    conditionGrade = 'Good (B)'
  } else if (pv >= 3.0) {
    riskScore += 60
    conditionGrade = 'Moderate (C)'
  } else {
    riskScore += 90
    conditionGrade = 'Poor (D)'
  }

  // 2. TOF and Attenuation Penalty (50 points max)
  if (tof > 120) riskScore += 30
  else if (tof > 80) riskScore += 15

  if (attenuation > 20) riskScore += 20
  else if (attenuation > 15) riskScore += 10

  // 3. Material Chemistry Penalty (40 points max)
  if (chlorineRisk > 0.4) riskScore += 25
  else if (chlorineRisk > 0.2) riskScore += 10
  if (phRisk < 9.5) riskScore += 15
  else if (phRisk < 11.5) riskScore += 5
  if (coverDepth < 20) riskScore += 10
  else if (coverDepth < 30) riskScore += 3

  // 4. Crack Width & Mix Grade Multipliers
  if (crackWidth > 0.5) riskScore *= 1.3
  else if (crackWidth > 0.2) riskScore *= 1.1
  if (mixGrade === 'm40') riskScore *= 0.9
  else if (mixGrade === 'm20') riskScore *= 1.1

  riskScore = Math.min(Math.round(riskScore), 100)

  let expectedDepthCm = thickness * 0.01 * (1 + tof * 0.005 + attenuation * 0.01)
  expectedDepthCm = Math.max(Math.min(expectedDepthCm, thickness / 2), 0.1)
  const repairPriorityCost = Math.round(repairCost * (1 + riskScore / 50))

  let colorClass: string
  if (riskScore >= 80) {
    conditionGrade = 'Critical (E)'
    colorClass = 'text-red-600'
  } else if (riskScore >= 50) {
    conditionGrade = 'High (D)'
    colorClass = 'text-orange-600'
  } else if (riskScore >= 30) {
    colorClass = 'text-yellow-600'
  } else {
    colorClass = 'text-green-600'
  }

  return { score: riskScore, grade: conditionGrade, colorClass, expectedDepthCm, repairPriorityCost }
}
