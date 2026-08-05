import { useCallback, useEffect, useRef, useState } from 'react'
import { useSimulation } from './useSimulation'
import { useNotification } from './useNotification'
import { computeCoverageDerived, draw3DCoverage } from '../utils/coverageCanvas'
import { scenarioOptions } from '../data/scenarios'
import type { ScenarioKey } from '../types'

interface CompletionState {
  key: string
  message: string
}

export function useCoverageMap() {
  const {
    crackSize,
    sensorDistance,
    setSensorDistance,
    crackPosition,
    setCrackPosition,
    scenarioVersion,
    loadScenario,
  } = useSimulation()
  const { showNotification } = useNotification()

  const canvasRef = useRef<HTMLCanvasElement>(null)
  const animationFrameRef = useRef<number | null>(null)
  const progressRef = useRef(0)

  const crackSizeRef = useRef(crackSize)
  const sensorDistanceRef = useRef(sensorDistance)
  const crackPositionRef = useRef(crackPosition)
  useEffect(() => {
    crackSizeRef.current = crackSize
  }, [crackSize])
  useEffect(() => {
    sensorDistanceRef.current = sensorDistance
  }, [sensorDistance])
  useEffect(() => {
    crackPositionRef.current = crackPosition
  }, [crackPosition])

  const derived = computeCoverageDerived(sensorDistance, crackPosition, crackSize)
  const paramsKey = `${crackSize}|${sensorDistance}|${crackPosition}`

  // Only holds the animation's "Analysis Complete" message; it is naturally treated as
  // stale (and the base ALERT/HEALTHY status shows instead) once any parameter changes.
  const [completion, setCompletion] = useState<CompletionState | null>(null)
  const statusText = completion && completion.key === paramsKey ? completion.message : derived.statusText

  const stopAnimation = useCallback(() => {
    if (animationFrameRef.current !== null) {
      cancelAnimationFrame(animationFrameRef.current)
      animationFrameRef.current = null
    }
  }, [])

  // Redraw the static frame whenever the shared parameters change (mirrors the sliders'
  // oninput handlers, which call draw3DCoverage() with no animation progress).
  useEffect(() => {
    if (canvasRef.current) {
      draw3DCoverage(canvasRef.current, sensorDistance, crackPosition, crackSize, 0)
    }
  }, [crackSize, sensorDistance, crackPosition])

  // A scenario load stops any in-flight animation (mirrors loadCoverageScenario()).
  useEffect(() => {
    if (scenarioVersion === 0) return
    stopAnimation()
  }, [scenarioVersion, stopAnimation])

  useEffect(() => stopAnimation, [stopAnimation])

  const startAnimation = useCallback(() => {
    stopAnimation()
    progressRef.current = 0
    showNotification('Starting real-time wave propagation simulation...')

    if (canvasRef.current) {
      draw3DCoverage(
        canvasRef.current,
        sensorDistanceRef.current,
        crackPositionRef.current,
        crackSizeRef.current,
        0,
      )
    }

    const tick = () => {
      progressRef.current += 1

      const distanceCm = sensorDistanceRef.current
      const position = crackPositionRef.current
      const size = crackSizeRef.current
      const detourMultiplier = size > 0.5 ? 1.15 : 1.0
      const maxCm = distanceCm * detourMultiplier

      if (progressRef.current > 500) {
        stopAnimation()
        return
      }

      if (progressRef.current > maxCm * 5) {
        progressRef.current = maxCm * 5
        stopAnimation()
        showNotification('Wave received by the receiver (R). Analysis Complete.')
        return
      }

      if (canvasRef.current) {
        const result = draw3DCoverage(canvasRef.current, distanceCm, position, size, progressRef.current)
        if (result.finalMessage) {
          setCompletion({ key: `${size}|${distanceCm}|${position}`, message: result.finalMessage })
        }
      }

      animationFrameRef.current = requestAnimationFrame(tick)
    }

    animationFrameRef.current = requestAnimationFrame(tick)
  }, [showNotification, stopAnimation])

  const handleScenarioChange = useCallback(
    (key: ScenarioKey) => {
      loadScenario(key)
    },
    [loadScenario],
  )

  return {
    canvasRef,
    directPathTOF: derived.directPathTOF,
    detourPathTOF: derived.detourPathTOF,
    crackFound: derived.crackFound,
    statusText,
    sensorDistance,
    setSensorDistance,
    crackPosition,
    setCrackPosition,
    startAnimation,
    handleScenarioChange,
    scenarioOptions,
  }
}
