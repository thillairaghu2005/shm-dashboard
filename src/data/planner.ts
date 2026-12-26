import type { RiskLevel, SemanticTone, StructureType } from '../types'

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
    'Document NDT readings in the central inspection log.',
    'Recalibrate ultrasonic transducers during the annual cycle.',
    'Perform visual inspection for emerging surface defects.',
  ],
  moderate: [
    'Increase ultrasonic testing frequency to monthly intervals.',
    'Conduct core sampling for compressive strength verification.',
    'Prepare budget for non-critical epoxy injection.',
  ],
  high: [
    'Schedule GPR scanning to confirm crack depth and void boundaries.',
    'Plan epoxy injection or crack stitching within 30 days.',
    'Review structural load calculations against current capacity.',
  ],
  critical: [
    'Initiate immediate load diversion or element isolation.',
    'Commission full structural investigation and load testing.',
    'Begin engineering design for partial or full replacement.',
  ],
}

export const priorityColorClass: Record<RiskLevel, string> = {
  critical: 'text-status-error',
  high: 'text-status-error',
  moderate: 'text-status-warning',
  low: 'text-status-success',
}

export const priorityTone: Record<RiskLevel, SemanticTone> = {
  critical: 'error',
  high: 'error',
  moderate: 'warning',
  low: 'success',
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
