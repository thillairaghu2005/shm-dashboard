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

  const [completion, setCompletion] = useState<CompletionState | null>(null)
  const statusText = completion && completion.key === paramsKey ? completion.message : derived.statusText

  const stopAnimation = useCallback(() => {
    if (animationFrameRef.current !== null) {
      cancelAnimationFrame(animationFrameRef.current)
      animationFrameRef.current = null
    }
  }, [])

  useEffect(() => {
    if (canvasRef.current) {
      draw3DCoverage(canvasRef.current, sensorDistance, crackPosition, crackSize, 0)
    }
  }, [crackSize, sensorDistance, crackPosition])

  useEffect(() => {
    if (scenarioVersion === 0) return
    stopAnimation()
  }, [scenarioVersion, stopAnimation])

  useEffect(() => stopAnimation, [stopAnimation])

  const startAnimation = useCallback(() => {
    stopAnimation()
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

    const distanceCm = sensorDistanceRef.current
    const position = crackPositionRef.current
    const size = crackSizeRef.current
    const crackFound = position > 0 && position < distanceCm && size > 0.5
    const detourMultiplier = crackFound ? 1.15 : 1.0
    const endProgress = distanceCm * detourMultiplier * 5

    if (prefersReduced && canvasRef.current) {
      const result = draw3DCoverage(canvasRef.current, distanceCm, position, size, endProgress)
      if (result.finalMessage) {
        setCompletion({ key: `${size}|${distanceCm}|${position}`, message: result.finalMessage })
        showNotification(result.finalMessage)
      }
      return
    }

    progressRef.current = 0
    showNotification('Running wave propagation simulation.')

    if (canvasRef.current) {
      draw3DCoverage(canvasRef.current, distanceCm, position, size, 0)
    }

    const tick = () => {
      progressRef.current += 2.2

      const curDist = sensorDistanceRef.current
      const curPos = crackPositionRef.current
      const curSize = crackSizeRef.current
      const curFound = curPos > 0 && curPos < curDist && curSize > 0.5
      const maxProgress = curDist * (curFound ? 1.15 : 1.0) * 5

      if (progressRef.current >= maxProgress) {
        if (canvasRef.current) {
          const result = draw3DCoverage(canvasRef.current, curDist, curPos, curSize, maxProgress)
          if (result.finalMessage) {
            setCompletion({ key: `${curSize}|${curDist}|${curPos}`, message: result.finalMessage })
            showNotification(result.finalMessage)
          }
        }
        stopAnimation()
        return
      }

      if (canvasRef.current) {
        draw3DCoverage(canvasRef.current, curDist, curPos, curSize, progressRef.current)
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
