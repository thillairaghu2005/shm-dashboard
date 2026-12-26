import { useView } from '../../hooks/useView'
import { useWaveSimulation } from '../../hooks/useWaveSimulation'
import { ViewHeader } from '../Shared/ViewHeader'
import { StatusBadge } from '../Shared/StatusBadge'

export function WaveAnalyzerView() {
  const { activeView } = useView()
  const {
    timeCanvasRef,
    freqCanvasRef,
    status,
    crackSize,
    setCrackSize,
    frequency,
    setFrequency,
    dampening,
    setDampening,
    dampeningLabel,
  } = useWaveSimulation()

  return (
    <div
      id="view-wave-analyzer"
      className={`app-view flex flex-col gap-8${activeView === 'wave-analyzer' ? ' active' : ''}`}
    >
      <ViewHeader
        title="Ultrasonic Waveform Analyzer"
        description="Adjust crack size, transducer frequency, and material dampening to inspect P-wave arrival delay and FFT high-frequency loss."
        viewId="wave-analyzer"
      />

      <div className="grid lg:grid-cols-12 gap-6 items-start">
        <section className="lg:col-span-4 shm-panel p-6 flex flex-col gap-5">
          <h2 className="text-base font-semibold text-fg">Simulation controls (P-wave)</h2>

          <div className="flex flex-col gap-2">
            <label htmlFor="sim-crack-size" className="flex items-center justify-between gap-2 text-sm">
              <span className="font-secondary font-medium text-fg-secondary">Crack size</span>
              <span id="val-crack-size" className="font-secondary font-semibold text-fg tabular-nums">
                {crackSize.toFixed(1)} mm
              </span>
            </label>
            <input
              type="range"
              id="sim-crack-size"
              value={crackSize}
              min={0}
              max={5}
              step={0.1}
              onChange={(e) => setCrackSize(parseFloat(e.target.value))}
              className="shm-range"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="sim-frequency" className="flex items-center justify-between gap-2 text-sm">
              <span className="font-secondary font-medium text-fg-secondary">Transducer frequency</span>
              <span id="val-frequency" className="font-secondary font-semibold text-fg tabular-nums">
                {frequency.toFixed(0)} kHz
              </span>
            </label>
            <input
              type="range"
              id="sim-frequency"
              value={frequency}
              min={20}
              max={100}
              step={1}
              onChange={(e) => setFrequency(parseFloat(e.target.value))}
              className="shm-range"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="sim-dampening" className="flex items-center justify-between gap-2 text-sm">
              <span className="font-secondary font-medium text-fg-secondary">Material dampening</span>
              <span id="val-dampening" className="font-secondary font-semibold text-fg">
                {dampeningLabel}
              </span>
            </label>
            <input
              type="range"
              id="sim-dampening"
              value={dampening}
              min={1}
              max={5}
              step={1}
              onChange={(e) => setDampening(parseFloat(e.target.value))}
              className="shm-range"
            />
          </div>

          <div className="shm-well p-3.5 flex flex-col gap-2">
            <div className="flex items-center justify-between gap-2">
              <span className="font-secondary text-xs font-medium text-fg-muted">Signal assessment</span>
              <StatusBadge tone={status.tone}>
                {status.tone === 'error' ? 'Severe' : status.tone === 'warning' ? 'Caution' : 'Healthy'}
              </StatusBadge>
            </div>
            <p id="wave-analysis-output" className={`text-sm font-medium leading-snug ${status.statusClass}`}>
              {status.statusMessage}
            </p>
          </div>
        </section>

        <div className="lg:col-span-8 flex flex-col gap-5">
          <section className="shm-panel p-5 sm:p-6 flex flex-col gap-3">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="text-base font-semibold text-fg">Time-domain waveform</h2>
              <span className="font-secondary text-xs text-fg-muted">Arrival delay &amp; amplitude decay</span>
            </div>
            <canvas
              ref={timeCanvasRef}
              id="time-domain-canvas"
              role="img"
              aria-label={`Time-domain ultrasonic waveform for ${crackSize.toFixed(1)} mm crack at ${frequency.toFixed(0)} kHz`}
              className="sim-canvas aspect-[640/180]"
            />
          </section>

          <section className="shm-panel p-5 sm:p-6 flex flex-col gap-3">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="text-base font-semibold text-fg">Frequency spectrum (FFT)</h2>
              <span className="font-secondary text-xs text-fg-muted">Center frequency peak vs. upper-band attenuation</span>
            </div>
            <canvas
              ref={freqCanvasRef}
              id="frequency-canvas"
              role="img"
              aria-label={`Frequency spectrum showing attenuation around ${frequency.toFixed(0)} kHz`}
              className="sim-canvas aspect-[640/180]"
            />
          </section>
        </div>
      </div>
    </div>
  )
}
