import { useState } from 'react'
import { useNotification } from './useNotification'
import { scalogramResults } from '../data/scalogram'
import type { SignalType } from '../types'

export function useScalogram() {
  const { showNotification } = useNotification()
  const [signalType, setSignalType] = useState<SignalType>('healthy')
  const [visualText, setVisualText] = useState('Simulated Scalogram Image / Time-Frequency Map')
  const [prediction, setPrediction] = useState('Awaiting Analysis...')
  const [predictionColorClass, setPredictionColorClass] = useState('text-purple-600')
  const [confidenceText, setConfidenceText] = useState('Confidence: 0%')

  const generateScalogram = () => {
    const result = scalogramResults[signalType]
    setVisualText(`Scalogram View: ${result.visualText}`)
    setPrediction(result.prediction)
    setPredictionColorClass(result.colorClass)
    setConfidenceText(`AI Confidence: ${result.confidence.toFixed(1)}% (VGG16/MobileNetV2)`)
    showNotification(result.prediction)
  }

  return {
    signalType,
    setSignalType,
    visualText,
    prediction,
    predictionColorClass,
    confidenceText,
    generateScalogram,
  }
}
