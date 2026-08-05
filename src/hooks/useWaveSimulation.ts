import { useEffect, useRef, useState } from 'react'
import { useSimulation } from './useSimulation'
import { computeWaveStatus, drawFrequencySpectrum, drawTimeDomain } from '../utils/waveCanvas'

const dampeningLabels: Record<number, string> = {
  1: 'Low',
  2: 'Mod-Low',
  3: 'Moderate',
  4: 'Mod-High',
  5: 'High',
}

export function useWaveSimulation() {
  const { crackSize, setCrackSize, frequency, setFrequency, dampening, setDampening } = useSimulation()
  const timeCanvasRef = useRef<HTMLCanvasElement>(null)
  const freqCanvasRef = useRef<HTMLCanvasElement>(null)
  const [status, setStatus] = useState(() => computeWaveStatus(crackSize))

  useEffect(() => {
    if (timeCanvasRef.current) {
      drawTimeDomain(timeCanvasRef.current, crackSize, frequency, dampening)
    }
    if (freqCanvasRef.current) {
      setStatus(drawFrequencySpectrum(freqCanvasRef.current, crackSize, frequency, dampening))
    } else {
      setStatus(computeWaveStatus(crackSize))
    }
  }, [crackSize, frequency, dampening])

  return {
    timeCanvasRef,
    freqCanvasRef,
    status,
    crackSize,
    setCrackSize,
    frequency,
    setFrequency,
    dampening,
    setDampening,
    dampeningLabel: dampeningLabels[dampening] ?? 'Moderate',
  }
}
