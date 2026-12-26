import type { RiskFormValues, RiskResult, SemanticTone } from '../types'

function finiteOr(value: number, fallback: number): number {
  return Number.isFinite(value) ? value : fallback
}

/** Deterministic structural risk scoring calculation. */
export function analyzeStructuralRisk(values: RiskFormValues): RiskResult {
  const tof = Math.max(0, finiteOr(values.tof, 65))
  const pv = Math.max(0, finiteOr(values.pv, 4.0))
  const attenuation = Math.max(0, finiteOr(values.attenuation, 8))
  const thickness = Math.max(1, finiteOr(values.thickness, 30))
  const crackWidth = Math.max(0, finiteOr(values.crackWidth, 0))
  const repairCost = Math.max(0, finiteOr(values.repairCost, 0))
  const chlorineRisk = Math.max(0, finiteOr(values.chlorineRisk, 0.08))
  const phRisk = Math.max(0, Math.min(14, finiteOr(values.phRisk, 12)))
  const coverDepth = Math.max(0, finiteOr(values.coverDepth, 25))
  const { mixGrade } = values

  let conditionGrade: string
  let riskScore = 0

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

  if (tof > 120) riskScore += 30
  else if (tof > 80) riskScore += 15

  if (attenuation > 20) riskScore += 20
  else if (attenuation > 15) riskScore += 10

  if (chlorineRisk > 0.4) riskScore += 25
  else if (chlorineRisk > 0.2) riskScore += 10
  if (phRisk < 9.5) riskScore += 15
  else if (phRisk < 11.5) riskScore += 5
  if (coverDepth < 20) riskScore += 10
  else if (coverDepth < 30) riskScore += 3

  if (crackWidth > 0.5) riskScore *= 1.3
  else if (crackWidth > 0.2) riskScore *= 1.1
  if (mixGrade === 'm40') riskScore *= 0.9
  else if (mixGrade === 'm20') riskScore *= 1.1

  riskScore = Math.min(Math.round(riskScore), 100)

  let expectedDepthCm = thickness * 0.01 * (1 + tof * 0.005 + attenuation * 0.01)
  expectedDepthCm = Math.max(Math.min(expectedDepthCm, thickness / 2), 0.1)
  const repairPriorityCost = Math.round(repairCost * (1 + riskScore / 50))

  let colorClass: string
  let tone: SemanticTone
  if (riskScore >= 80) {
    conditionGrade = 'Critical (E)'
    colorClass = 'text-status-error'
    tone = 'error'
  } else if (riskScore >= 50) {
    conditionGrade = 'High (D)'
    colorClass = 'text-status-error'
    tone = 'error'
  } else if (riskScore >= 30) {
    colorClass = 'text-status-warning'
    tone = 'warning'
  } else {
    colorClass = 'text-status-success'
    tone = 'success'
  }

  return { score: riskScore, grade: conditionGrade, colorClass, tone, expectedDepthCm, repairPriorityCost }
}
