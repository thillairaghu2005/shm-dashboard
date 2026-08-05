import { createContext, useCallback, useState, type ReactNode } from 'react'
import type { ScenarioKey } from '../types'
import { coverageScenarios } from '../data/scenarios'
import { useNotification } from '../hooks/useNotification'

interface InstantValues {
  tof: number
  pv: number
  attenuation: number
}

interface SimulationContextValue {
  // Wave Analyzer controls (also drive the Coverage Map crack visuals)
  crackSize: number
  setCrackSize: (value: number) => void
  frequency: number
  setFrequency: (value: number) => void
  dampening: number
  setDampening: (value: number) => void

  // Coverage Map controls
  sensorDistance: number
  setSensorDistance: (value: number) => void
  crackPosition: number
  setCrackPosition: (value: number) => void
  scenarioVersion: number

  // Live NDT Data instant-reading form fields
  instantTof: number
  setInstantTof: (value: number) => void
  instantPv: number
  setInstantPv: (value: number) => void
  instantAttenuation: number
  setInstantAttenuation: (value: number) => void

  // Values actually "simulated" (confirmed) - drive the metric cards
  confirmedTof: number
  confirmedPv: number
  confirmedAttenuation: number

  // Risk & Planner form fields kept in sync with the last simulated reading
  riskTof: number
  riskPv: number
  riskAttenuation: number
  riskChlorine: number
  riskPh: number
  instantSimVersion: number

  runInstantSimulation: (notify: boolean, overrideValues?: InstantValues) => void
  loadScenario: (key: ScenarioKey) => void
}

// eslint-disable-next-line react-refresh/only-export-components -- context object is consumed via useSimulation()
export const SimulationContext = createContext<SimulationContextValue | null>(null)

function clampDampening(attenuation: number): number {
  return Math.max(1, Math.min(5, Math.round(attenuation / 8)))
}

export function SimulationProvider({ children }: { children: ReactNode }) {
  const { showNotification } = useNotification()

  const initialScenario = coverageScenarios.healthy

  const [crackSize, setCrackSize] = useState(initialScenario.size)
  const [frequency, setFrequency] = useState(50)
  const [dampening, setDampening] = useState(clampDampening(initialScenario.attenuation))

  const [sensorDistance, setSensorDistance] = useState(initialScenario.distance)
  const [crackPosition, setCrackPosition] = useState(initialScenario.position)
  const [scenarioVersion, setScenarioVersion] = useState(0)

  const [instantTof, setInstantTof] = useState(initialScenario.tof)
  const [instantPv, setInstantPv] = useState(initialScenario.pv)
  const [instantAttenuation, setInstantAttenuation] = useState(initialScenario.attenuation)

  const [confirmedTof, setConfirmedTof] = useState(initialScenario.tof)
  const [confirmedPv, setConfirmedPv] = useState(initialScenario.pv)
  const [confirmedAttenuation, setConfirmedAttenuation] = useState(initialScenario.attenuation)

  const [riskTof, setRiskTof] = useState(initialScenario.tof)
  const [riskPv, setRiskPv] = useState(initialScenario.pv)
  const [riskAttenuation, setRiskAttenuation] = useState(initialScenario.attenuation)
  const [riskChlorine, setRiskChlorine] = useState(0.08)
  const [riskPh, setRiskPh] = useState(12.0)
  const [instantSimVersion, setInstantSimVersion] = useState(0)

  const runInstantSimulation = useCallback(
    (notify: boolean, overrideValues?: InstantValues) => {
      const tof = overrideValues?.tof ?? instantTof
      const pv = overrideValues?.pv ?? instantPv
      const attenuation = overrideValues?.attenuation ?? instantAttenuation

      if (overrideValues) {
        setInstantTof(tof)
        setInstantPv(pv)
        setInstantAttenuation(attenuation)
      }

      setConfirmedTof(tof)
      setConfirmedPv(pv)
      setConfirmedAttenuation(attenuation)

      setRiskTof(tof)
      setRiskPv(pv)
      setRiskAttenuation(attenuation)
      setRiskChlorine(0.08)
      setRiskPh(12.0)
      setInstantSimVersion((v) => v + 1)

      if (notify) {
        showNotification(`Instant Sensor Simulation Complete. TOF: ${tof} μs, PV: ${pv} km/s.`)
      }
    },
    [instantTof, instantPv, instantAttenuation, showNotification],
  )

  const loadScenario = useCallback(
    (key: ScenarioKey) => {
      const scenario = coverageScenarios[key]

      setCrackSize(scenario.size)
      setDampening(clampDampening(scenario.attenuation))
      setSensorDistance(scenario.distance)
      setCrackPosition(scenario.position)
      setScenarioVersion((v) => v + 1)

      runInstantSimulation(false, {
        tof: scenario.tof,
        pv: scenario.pv,
        attenuation: scenario.attenuation,
      })

      showNotification(`Loaded scenario: ${scenario.name}`)
    },
    [runInstantSimulation, showNotification],
  )

  return (
    <SimulationContext.Provider
      value={{
        crackSize,
        setCrackSize,
        frequency,
        setFrequency,
        dampening,
        setDampening,
        sensorDistance,
        setSensorDistance,
        crackPosition,
        setCrackPosition,
        scenarioVersion,
        instantTof,
        setInstantTof,
        instantPv,
        setInstantPv,
        instantAttenuation,
        setInstantAttenuation,
        confirmedTof,
        confirmedPv,
        confirmedAttenuation,
        riskTof,
        riskPv,
        riskAttenuation,
        riskChlorine,
        riskPh,
        instantSimVersion,
        runInstantSimulation,
        loadScenario,
      }}
    >
      {children}
    </SimulationContext.Provider>
  )
}
