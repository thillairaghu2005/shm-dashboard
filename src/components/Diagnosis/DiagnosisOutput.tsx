import { AlertTriangle } from 'lucide-react'
import type { DiagnosisResult } from '../../types'

interface DiagnosisOutputProps {
  result: DiagnosisResult
}

export function DiagnosisOutput({ result }: DiagnosisOutputProps) {
  return (
    <div id="diagnosis-output" className="neumorphic-card p-8 space-y-6">
      <h4 className="text-2xl font-semibold text-gray-800 flex items-center space-x-2">
        <AlertTriangle className="w-6 h-6" />
        <span id="diagnosis-title">{result.title}</span>
      </h4>

      <div className="space-y-3">
        <p className="text-sm font-medium text-gray-500">Likely Structural Cause:</p>
        <p id="diagnosis-cause" className="text-xl font-bold text-gray-800">
          {result.cause}
        </p>
      </div>
      <div className="space-y-3">
        <p className="text-sm font-medium text-gray-500">Recommended Action:</p>
        <p id="diagnosis-action" className="text-base text-gray-600">
          {result.action}
        </p>
      </div>
    </div>
  )
}
