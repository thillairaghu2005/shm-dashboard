export type ViewId =
  | 'dashboard'
  | 'metrics'
  | 'wave-analyzer'
  | 'coverage-map'
  | 'risk-planner'
  | 'ai-diagnosis'
  | 'optimization'
  | 'library'
  | 'chatbot'

export type ScenarioKey =
  | 'healthy'
  | 'microcrack'
  | 'corrosion'
  | 'largevoid'
  | 'lowstrength'
  | 'critical'

export interface CoverageScenario {
  name: string
  size: number
  position: number
  distance: number
  pv: number
  tof: number
  attenuation: number
}

export type MetricId =
  | 'tof'
  | 'pv'
  | 'attenuation'
  | 'impedance'
  | 'chlorine'
  | 'ph'
  | 'depth'
  | 'temp'

export type SemanticTone = 'neutral' | 'success' | 'warning' | 'error' | 'info'

export interface MetricStatus {
  className: string
  text: string
}

export interface DerivedMetrics {
  tof: number
  pv: number
  attenuation: number
  impedance: number
  chlorine: number
  ph: number
  depth: number
  temp: number
}

export type LibraryCategory = 'ultrasonic' | 'ai' | 'materials'

export interface DocumentationBullet {
  label: string
  detail: string
}

export interface DocumentationSection {
  heading: string
  paragraphs?: string[]
  bullets?: DocumentationBullet[]
}

export interface LibraryEntry {
  title: string
  description: string
  modules: string[]
  sections: DocumentationSection[]
}

export type StructureType = 'pillar' | 'beam' | 'slab' | 'foundation'
export type MixGrade = 'm20' | 'm30' | 'm40'

export interface RiskFormValues {
  structure: StructureType
  mixGrade: MixGrade
  tof: number
  pv: number
  attenuation: number
  chlorineRisk: number
  phRisk: number
  thickness: number
  crackWidth: number
  coverDepth: number
  repairCost: number
}

export interface RiskResult {
  score: number
  grade: string
  colorClass: string
  tone: SemanticTone
  expectedDepthCm: number
  repairPriorityCost: number
}

export type RiskLevel = 'low' | 'moderate' | 'high' | 'critical'

export type SymptomKey =
  | 'wave_delay'
  | 'attenuation'
  | 'echoes'
  | 'low_pv'
  | 'loss'

export interface DiagnosisResult {
  title: string
  cause: string
  action: string
}

export type SignalType = 'healthy' | 'microcrack' | 'severe'

export interface ScalogramResult {
  prediction: string
  confidence: number
  colorClass: string
  tone: SemanticTone
  visualText: string
}

export interface ChatMessage {
  id: number
  role: 'user' | 'ai'
  content: string
  loading?: boolean
}
