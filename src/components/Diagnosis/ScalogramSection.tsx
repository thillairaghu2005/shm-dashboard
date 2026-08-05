import { SignalHigh } from 'lucide-react'
import { useScalogram } from '../../hooks/useScalogram'
import { signalTypeOptions } from '../../data/scalogram'
import { SelectOptions } from '../Shared/SelectOptions'
import type { SignalType } from '../../types'

export function ScalogramSection() {
  const {
    signalType,
    setSignalType,
    visualText,
    prediction,
    predictionColorClass,
    confidenceText,
    generateScalogram,
  } = useScalogram()

  return (
    <section className="space-y-6">
      <h3 className="text-3xl font-semibold text-gray-700">
        2. AI Scalogram Viewer Simulation (CNN Input)
      </h3>
      <p className="text-gray-600">
        Simulates the AI's core process: converting the time-series data into a visual frequency map
        (Scalogram) for CNN processing.
      </p>

      <div className="neumorphic-card p-8 max-w-4xl mx-auto space-y-6">
        <h4 className="text-2xl font-semibold text-gray-800 flex items-center space-x-2">
          <SignalHigh className="w-6 h-6" /> Signal State Simulator
        </h4>

        <div className="flex flex-col sm:flex-row justify-around items-end space-y-4 sm:space-y-0 sm:space-x-4">
          <div className="flex-1 w-full">
            <label htmlFor="signal-type" className="block text-sm font-medium mb-1">
              Select Waveform Condition:
            </label>
            <select
              id="signal-type"
              className="neumorphic-input cursor-pointer"
              value={signalType}
              onChange={(e) => setSignalType(e.target.value as SignalType)}
            >
              <SelectOptions options={signalTypeOptions} />
            </select>
          </div>
          <button
            onClick={generateScalogram}
            className="neumorphic-cta px-6 py-3 font-bold text-lg w-full sm:w-auto"
          >
            Analyze Waveform
          </button>
        </div>

        <div id="scalogram-output" className="neumorphic-card p-6 text-center space-y-4">
          <h4 className="text-xl font-bold text-gray-700">Simulated AI Classification Result:</h4>
          <div className="bg-gray-200 h-40 w-full rounded-lg flex items-center justify-center text-gray-500">
            <p id="scalogram-visual">{visualText}</p>
          </div>
          <p id="ai-prediction" className={`text-2xl font-bold ${predictionColorClass}`}>
            {prediction}
          </p>
          <p id="ai-confidence" className="text-sm text-gray-600">
            {confidenceText}
          </p>
        </div>
      </div>
    </section>
  )
}
