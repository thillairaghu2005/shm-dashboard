import { useState } from 'react'
import { Play } from 'lucide-react'
import { useView } from '../../hooks/useView'
import { useCoverageMap } from '../../hooks/useCoverageMap'
import { ViewHeader } from '../Shared/ViewHeader'
import { SelectOptions } from '../Shared/SelectOptions'
import type { ScenarioKey } from '../../types'

export function CoverageMapView() {
  const { activeView } = useView()
  const {
    canvasRef,
    directPathTOF,
    detourPathTOF,
    crackFound,
    statusText,
    sensorDistance,
    setSensorDistance,
    crackPosition,
    setCrackPosition,
    startAnimation,
    handleScenarioChange,
    scenarioOptions,
  } = useCoverageMap()

  const [scenarioKey, setScenarioKey] = useState<ScenarioKey>('healthy')

  const onScenarioChange = (key: ScenarioKey) => {
    setScenarioKey(key)
    handleScenarioChange(key)
  }

  return (
    <div id="view-coverage-map" className={`app-view space-y-8${activeView === 'coverage-map' ? ' active' : ''}`}>
      <ViewHeader title="3D Ultrasonic Sensor Coverage Map" viewId="coverage-map" />
      <p className="text-gray-600 max-w-3xl">
        Visualize the wave path (direct vs. detour) in real-time. The increased Time of Flight (TOF) for
        the detour path is the primary indicator of internal damage. Select a scenario below to load
        pre-set crack conditions.
      </p>

      <div className="neumorphic-card p-8 max-w-5xl mx-auto space-y-6">
        <div className="grid lg:grid-cols-3 gap-6">
          <canvas
            ref={canvasRef}
            id="coverage-canvas"
            width={600}
            height={300}
            className="sim-canvas w-full lg:col-span-2"
          />

          <div className="neumorphic-card p-4 space-y-3 bg-gray-100 lg:col-span-1">
            <h4 className="text-lg font-bold text-gray-800">Live NDT Feedback</h4>
            <div className="border-b border-gray-300 pb-2">
              <p className="text-sm font-medium text-gray-600">Direct Path TOF (Healthy)</p>
              <p id="live-tof-direct" className="text-xl font-bold text-green-600">
                {directPathTOF} μs
              </p>
            </div>
            <div>
              <p className="text-sm font-medium text-gray-600">Observed TOF (Simulated)</p>
              <p
                id="live-tof-observed"
                className={`text-xl font-bold ${crackFound ? 'text-red-600' : 'text-green-600'}`}
              >
                {crackFound ? detourPathTOF : directPathTOF} μs
              </p>
            </div>
            <p id="coverage-status" className="text-xs text-gray-500 pt-2">
              {statusText}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="md:col-span-1">
            <label htmlFor="scenario-select" className="block text-sm font-medium mb-1">
              Select Structural Scenario:
            </label>
            <select
              id="scenario-select"
              className="neumorphic-input cursor-pointer"
              value={scenarioKey}
              onChange={(e) => onScenarioChange(e.target.value as ScenarioKey)}
            >
              <SelectOptions options={scenarioOptions} />
            </select>
          </div>
          <div>
            <label htmlFor="sensor-distance" className="block text-sm font-medium mb-1 flex justify-between">
              <span>Sensor Distance (L, cm):</span>
              <span id="val-sensor-distance" className="font-bold text-blue-600">
                {sensorDistance} cm
              </span>
            </label>
            <input
              type="range"
              id="sensor-distance"
              value={sensorDistance}
              min={10}
              max={80}
              step={5}
              onChange={(e) => setSensorDistance(parseInt(e.target.value, 10))}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
            />
          </div>
          <div>
            <label htmlFor="crack-position" className="block text-sm font-medium mb-1 flex justify-between">
              <span>Simulated Flaw Position (a, cm from T):</span>
              <span id="val-crack-position" className="font-bold text-red-600">
                {crackPosition} cm
              </span>
            </label>
            <input
              type="range"
              id="crack-position"
              value={crackPosition}
              min={0}
              max={80}
              step={5}
              onChange={(e) => setCrackPosition(parseInt(e.target.value, 10))}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
            />
          </div>
        </div>
        <button onClick={startAnimation} className="w-full py-3 font-bold neumorphic-cta">
          <Play className="w-5 h-5 mr-2 inline-block" /> Run Wave Animation
        </button>
      </div>
    </div>
  )
}
