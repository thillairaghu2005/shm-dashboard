import { useState } from 'react'
import { useNotification } from './useNotification'
import { scalogramResults } from '../data/scalogram'
import type { SemanticTone, SignalType } from '../types'

export function useScalogram() {
  const { showNotification } = useNotification()
  const [signalType, setSignalType] = useState<SignalType>('healthy')
  const [analyzedType, setAnalyzedType] = useState<SignalType | null>(null)
  const [visualText, setVisualText] = useState('Select a waveform condition and click Analyze Waveform to render the scalogram map.')
  const [prediction, setPrediction] = useState('Awaiting analysis')
  const [predictionTone, setPredictionTone] = useState<SemanticTone>('neutral')
  const [predictionColorClass, setPredictionColorClass] = useState('text-fg-secondary')
  const [confidenceText, setConfidenceText] = useState('Simulated confidence: —')

  const generateScalogram = () => {
    const result = scalogramResults[signalType]
    setAnalyzedType(signalType)
    setVisualText(result.visualText)
    setPrediction(result.prediction)
    setPredictionTone(result.tone)
    setPredictionColorClass(result.colorClass)
    setConfidenceText(`Simulated confidence: ${result.confidence.toFixed(1)}% (VGG16 / MobileNetV2 reference)`)
    showNotification(`Scalogram analysis complete: ${result.prediction}`)
  }

  return {
    signalType,
    setSignalType,
    analyzedType,
    visualText,
    prediction,
    predictionTone,
    predictionColorClass,
    confidenceText,
    generateScalogram,
  }
}
