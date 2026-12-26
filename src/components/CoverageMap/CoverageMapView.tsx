import { useState } from 'react'
import { Play } from 'lucide-react'
import { useView } from '../../hooks/useView'
import { useCoverageMap } from '../../hooks/useCoverageMap'
import { ViewHeader } from '../Shared/ViewHeader'
import { SelectOptions } from '../Shared/SelectOptions'
import { StatusBadge } from '../Shared/StatusBadge'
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
    <div
      id="view-coverage-map"
      className={`app-view flex flex-col gap-8${activeView === 'coverage-map' ? ' active' : ''}`}
    >
      <ViewHeader
        title="Ultrasonic Sensor Coverage Map"
        description="Compare direct versus detour wave propagation paths through a concrete section. Select a structural scenario to load preset parameters."
        viewId="coverage-map"
      />

      <div className="grid lg:grid-cols-12 gap-6 items-start">
        <section className="lg:col-span-8 shm-panel p-5 sm:p-6 flex flex-col gap-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-base font-semibold text-fg">Wave path schematic</h2>
            <span className="font-secondary text-xs text-fg-muted">
              TX = Transmitter &nbsp;·&nbsp; RX = Receiver
            </span>
          </div>

          <canvas
            ref={canvasRef}
            id="coverage-canvas"
            role="img"
            aria-label={`Ultrasonic concrete section schematic over ${sensorDistance} cm with ${crackFound ? 'detour path around internal flaw' : 'clear direct path'}`}
            className="sim-canvas aspect-[640/300]"
          />

          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <p id="coverage-status" className="text-sm text-fg-secondary">
              {statusText}
            </p>
            <button type="button" onClick={startAnimation} className="shm-btn-primary px-4 py-2 text-sm shrink-0">
              <Play className="w-4 h-4" strokeWidth={1.75} />
              <span>Run Wave Animation</span>
            </button>
          </div>
        </section>

        <div className="lg:col-span-4 flex flex-col gap-5">
          <section className="shm-panel p-6 flex flex-col gap-4">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-base font-semibold text-fg">NDT path feedback</h2>
              <StatusBadge tone={crackFound ? 'error' : 'success'}>
                {crackFound ? 'Detour detected' : 'Clear path'}
              </StatusBadge>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="shm-well p-3.5 flex flex-col gap-1">
                <span className="font-secondary text-xs text-fg-muted">Direct path TOF</span>
                <span id="live-tof-direct" className="text-xl font-semibold text-fg tabular-nums">
                  {directPathTOF} μs
                </span>
              </div>
              <div className="shm-well p-3.5 flex flex-col gap-1">
                <span className="font-secondary text-xs text-fg-muted">Observed TOF</span>
                <span
                  id="live-tof-observed"
                  className={`text-xl font-semibold tabular-nums ${crackFound ? 'text-status-error' : 'text-status-success'}`}
                >
                  {crackFound ? detourPathTOF : directPathTOF} μs
                </span>
              </div>
            </div>
          </section>

          <section className="shm-panel p-6 flex flex-col gap-5">
            <h2 className="text-base font-semibold text-fg">Scenario controls</h2>

            <div>
              <label htmlFor="scenario-select" className="shm-label">
                Structural scenario
              </label>
              <select
                id="scenario-select"
                className="shm-input cursor-pointer"
                value={scenarioKey}
                onChange={(e) => onScenarioChange(e.target.value as ScenarioKey)}
              >
                <SelectOptions options={scenarioOptions} />
              </select>
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="sensor-distance" className="flex items-center justify-between gap-2 text-sm">
                <span className="font-secondary font-medium text-fg-secondary">Sensor distance (L)</span>
                <span id="val-sensor-distance" className="font-secondary font-semibold text-fg tabular-nums">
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
                className="shm-range"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="crack-position" className="flex items-center justify-between gap-2 text-sm">
                <span className="font-secondary font-medium text-fg-secondary">Flaw position from TX</span>
                <span id="val-crack-position" className="font-secondary font-semibold text-fg tabular-nums">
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
                className="shm-range"
              />
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}
