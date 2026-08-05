import type { RiskLevel, StructureType } from '../types'

export const structPlans: Record<StructureType, Record<RiskLevel, string>> = {
  pillar: {
    low: 'Routine Inspection (Quarterly)',
    moderate: 'Non-Critical Repair Schedule (Next 6 Months)',
    high: 'Urgent Repair/Monitoring (Next 30 Days)',
    critical: 'Immediate Closure and Stabilization',
  },
  beam: {
    low: 'Routine Inspection (Quarterly)',
    moderate: 'Non-Critical Repair Schedule (Next 6 Months)',
    high: 'Urgent Repair/Monitoring (Next 30 Days)',
    critical: 'Immediate Closure and Stabilization',
  },
  slab: {
    low: 'Routine Inspection (Annual)',
    moderate: 'Surface Treatment/Patching (Next 3 Months)',
    high: 'Deep Penetrating Repair/GPR Scan (Next 14 Days)',
    critical: 'Immediate Lane/Area Closure and Replacement Planning',
  },
  foundation: {
    low: 'Routine Inspection (Biannual)',
    moderate: 'Monitor Settlement/Tilt Sensors (Monthly)',
    high: 'Geotechnical Investigation & Underpinning Plan (Next 30 Days)',
    critical: 'Emergency Load Reduction & Structural Review',
  },
}

export const planTasks: Record<RiskLevel, string[]> = {
  low: [
    '1. Document NDT readings in the central database.',
    '2. Recalibrate sensors (annual procedure).',
    '3. Perform visual inspection for new surface defects.',
  ],
  moderate: [
    '1. Increase ultrasonic testing frequency (monthly).',
    '2. Conduct core sampling for compressive strength check.',
    '3. Prepare budget for non-critical epoxy injection.',
  ],
  high: [
    '1. IMMEDIATE GPR scanning to confirm crack depth/void location.',
    '2. Schedule epoxy injection or crack stitching in the next 30 days.',
    '3. Review structural calculations for current load limits.',
  ],
  critical: [
    '1. IMMEDIATE load diversion/element isolation.',
    '2. Conduct full structural investigation and load testing.',
    '3. Initiate design process for partial or full replacement.',
  ],
}

export const priorityColorClass: Record<RiskLevel, string> = {
  critical: 'text-red-700',
  high: 'text-orange-700',
  moderate: 'text-yellow-700',
  low: 'text-blue-700',
}

export const structureOptions: { value: StructureType; label: string }[] = [
  { value: 'pillar', label: 'Pillar/Column' },
  { value: 'beam', label: 'Building Beam' },
  { value: 'slab', label: 'Slab/Deck' },
  { value: 'foundation', label: 'Foundation' },
]

export const riskLevelOptions: { value: RiskLevel; label: string }[] = [
  { value: 'low', label: 'Low Risk (Grade A/B)' },
  { value: 'moderate', label: 'Moderate Risk (Grade C)' },
  { value: 'high', label: 'High Risk (Grade D/E)' },
  { value: 'critical', label: 'Critical Risk (Immediate Action)' },
]
