import { AlertTriangle, Target } from 'lucide-react'
import type { RiskResult } from '../../types'

interface RiskAnalyzerOutputProps {
  result: RiskResult | null
}

export function RiskAnalyzerOutput({ result }: RiskAnalyzerOutputProps) {
  if (!result) {
    return (
      <div
        id="initial-output-placeholder"
        className="neumorphic-card p-8 flex items-center justify-center h-full min-h-[300px]"
      >
        <div className="text-center text-gray-500">
          <Target className="w-10 h-10 mx-auto mb-2" />
          <p>Input your parameters and click 'Analyze Structural Risk' to see the diagnostic results.</p>
        </div>
      </div>
    )
  }

  return (
    <div id="demo-output" className="neumorphic-card p-8 space-y-6">
      <h4 className="text-2xl font-semibold text-gray-800 flex items-center space-x-2">
        <AlertTriangle className="w-6 h-6" />
        <span>AI Structural Risk Assessment</span>
      </h4>

      <div className="space-y-4">
        <div className="neumorphic-card p-4 rounded-xl">
          <p className="text-sm font-medium text-gray-500">Structural Condition Grade:</p>
          <p id="output-grade" className={`text-2xl font-bold ${result.colorClass}`}>
            {result.grade}
          </p>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div className="neumorphic-card p-4 rounded-xl">
            <p className="text-sm font-medium text-gray-500">Estimated Crack Depth (cm):</p>
            <p id="output-depth" className="text-xl font-bold text-purple-600">
              {result.expectedDepthCm.toFixed(2)} cm
            </p>
          </div>
          <div className="neumorphic-card p-4 rounded-xl">
            <p className="text-sm font-medium text-gray-500">Priority Repair Cost (₹, mock):</p>
            <p id="output-cost" className="text-xl font-bold text-red-600">
              ₹ {result.repairPriorityCost.toLocaleString()}
            </p>
          </div>
        </div>
        <div className="neumorphic-card p-4 rounded-xl">
          <p className="text-sm font-medium text-gray-500">Overall Structural Risk Score:</p>
          <p id="output-risk" className={`text-2xl font-bold ${result.colorClass}`}>
            {result.score}%
          </p>
        </div>
      </div>
    </div>
  )
}
