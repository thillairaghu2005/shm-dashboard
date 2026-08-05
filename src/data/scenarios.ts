import type { CoverageScenario, ScenarioKey } from '../types'

export const coverageScenarios: Record<ScenarioKey, CoverageScenario> = {
  healthy: {
    name: 'Healthy Concrete (Minimal Cracks)',
    size: 0.1,
    position: 40,
    distance: 30,
    pv: 4.5,
    tof: 65,
    attenuation: 8,
  },
  microcrack: {
    name: 'Micro-Crack Detected (Low Delay)',
    size: 1.5,
    position: 20,
    distance: 40,
    pv: 4.0,
    tof: 100,
    attenuation: 15,
  },
  corrosion: {
    name: 'Rebar Corrosion Damage (Medium Risk)',
    size: 0.8,
    position: 50,
    distance: 50,
    pv: 3.8,
    tof: 135,
    attenuation: 18,
  },
  largevoid: {
    name: 'Large Void/Honeycombing (High Delay)',
    size: 3.0,
    position: 25,
    distance: 30,
    pv: 3.5,
    tof: 120,
    attenuation: 25,
  },
  lowstrength: {
    name: 'Low Strength Concrete (Widespread)',
    size: 0.5,
    position: 10,
    distance: 30,
    pv: 3.0,
    tof: 160,
    attenuation: 10,
  },
  critical: {
    name: 'Critical Delamination (Max Risk)',
    size: 5.0,
    position: 55,
    distance: 60,
    pv: 2.5,
    tof: 200,
    attenuation: 35,
  },
}

export const scenarioOptions: { value: ScenarioKey; label: string }[] = [
  { value: 'healthy', label: '1. Healthy Concrete (Minimal Cracks)' },
  { value: 'microcrack', label: '2. Micro-Crack Detected (Low Delay)' },
  { value: 'corrosion', label: '3. Rebar Corrosion Damage (Medium Risk)' },
  { value: 'largevoid', label: '4. Large Void/Honeycombing (High Delay)' },
  { value: 'lowstrength', label: '5. Low Strength/High Porosity (Widespread)' },
  { value: 'critical', label: '6. Critical Delamination (Max Risk)' },
]
