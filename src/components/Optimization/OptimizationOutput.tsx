import { Calculator } from 'lucide-react'
import type { OptimizationResult } from '../../hooks/useOptimization'

interface OptimizationOutputProps {
  result: OptimizationResult | null
}

const DEFAULT_MESSAGE = 'Adjust the sliders to find the optimal resource allocation for maximum accuracy!'

export function OptimizationOutput({ result }: OptimizationOutputProps) {
  const density = result?.density ?? 0
  const ai = result?.ai ?? 0
  const manual = result?.manual ?? 0

  return (
    <div id="optimization-output" className="neumorphic-card p-8 space-y-6">
      <h3 className="text-2xl font-semibold text-gray-800 flex items-center space-x-2">
        <Calculator className="w-6 h-6" />
        <span>Efficiency Results</span>
      </h3>

      <div className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div className="neumorphic-card p-4 rounded-xl bg-white/70">
            <p className="text-sm font-medium text-gray-500">Detection Accuracy (Simulated):</p>
            <p id="opt-accuracy" className="text-xl font-bold text-purple-600">
              {result ? `${result.detectionAccuracy}%` : '0%'}
            </p>
          </div>
          <div className="neumorphic-card p-4 rounded-xl bg-white/70">
            <p className="text-sm font-medium text-gray-500">Estimated Cost Savings (Mock):</p>
            <p id="opt-savings" className="text-xl font-bold text-blue-600">
              {result ? `₹ ${result.costSavings.toLocaleString()}` : '₹ 0'}
            </p>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div className="neumorphic-card p-4 rounded-xl bg-white/70">
            <p className="text-sm font-medium text-gray-500">Inspection Time Reduction:</p>
            <p id="opt-reduction" className="text-xl font-bold text-red-600">
              {result ? `${result.inspectionTimeReduction}%` : '0%'}
            </p>
          </div>
          <div className="neumorphic-card p-4 rounded-xl bg-white/70">
            <p className="text-sm font-medium text-gray-500">Anomaly Detection Rate:</p>
            <p id="opt-rate" className="text-xl font-bold text-lime-600">
              {result ? `${result.anomalyRate}%` : '0%'}
            </p>
          </div>
        </div>

        <div id="opt-visualization" className="space-y-3 pt-4 border-t border-gray-300">
          <p className="text-sm font-medium text-gray-700 font-bold mb-2">
            Budget Allocation (Actual vs. Optimal 50:30:20)
          </p>
          <div className="space-y-1">
            <span className="text-xs text-gray-600">Sensor Density (Target: 50%)</span>
            <div id="vis-density-bar" className="h-3 rounded-full bg-blue-300" style={{ width: `${density}%` }} />
          </div>
          <div className="space-y-1">
            <span className="text-xs text-gray-600">AI Processing (Target: 30%)</span>
            <div id="vis-ai-bar" className="h-3 rounded-full bg-red-300" style={{ width: `${ai}%` }} />
          </div>
          <div className="space-y-1">
            <span className="text-xs text-gray-600">Manual Verification (Target: 20%)</span>
            <div id="vis-manual-bar" className="h-3 rounded-full bg-gray-300" style={{ width: `${manual}%` }} />
          </div>
        </div>

        <p id="opt-message" className="text-base text-gray-600 pt-2">
          {result?.message ?? DEFAULT_MESSAGE}
        </p>
      </div>
    </div>
  )
}
