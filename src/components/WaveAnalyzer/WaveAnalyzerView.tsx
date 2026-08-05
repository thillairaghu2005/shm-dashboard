import { useView } from '../../hooks/useView'
import { useWaveSimulation } from '../../hooks/useWaveSimulation'
import { ViewHeader } from '../Shared/ViewHeader'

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
      className={`app-view space-y-8${activeView === 'wave-analyzer' ? ' active' : ''}`}
    >
      <ViewHeader title="Ultrasonic Waveform Analyzer" viewId="wave-analyzer" />
      <p className="text-gray-600 max-w-3xl">
        Manipulate structural parameters (Crack Size, Material Damping) to visualize their direct effect
        on the Time-Domain Waveform and the resulting Frequency Spectrum (FFT).
      </p>

      <div className="neumorphic-card p-8 max-w-6xl mx-auto space-y-6">
        <div className="grid md:grid-cols-3 gap-6">
          <div className="md:col-span-1 space-y-4">
            <h3 className="text-xl font-semibold text-gray-700">Simulation Controls (P-Wave)</h3>

            <div>
              <label htmlFor="sim-crack-size" className="block text-sm font-medium mb-1 flex justify-between">
                <span>Simulated Crack Size (mm):</span>
                <span id="val-crack-size" className="font-bold text-red-600">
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
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
              />
            </div>

            <div>
              <label htmlFor="sim-frequency" className="block text-sm font-medium mb-1 flex justify-between">
                <span>Transducer Frequency (kHz):</span>
                <span id="val-frequency" className="font-bold text-blue-600">
                  {frequency.toFixed(0)} kHz
                </span>
              </label>
              <input
                type="range"
                id="sim-frequency"
                value={frequency}
                min={20}
                max={100}
                onChange={(e) => setFrequency(parseFloat(e.target.value))}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
              />
            </div>

            <div>
              <label htmlFor="sim-dampening" className="block text-sm font-medium mb-1 flex justify-between">
                <span>Material Dampening (Low Quality):</span>
                <span id="val-dampening" className="font-bold text-gray-600">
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
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
              />
            </div>
            <p className="text-xs text-gray-500 mt-4">
              Note: Larger cracks cause delay and high-frequency energy loss.
            </p>
          </div>

          <div className="md:col-span-2 space-y-4">
            <div className="neumorphic-card p-4 rounded-xl">
              <h4 className="text-lg font-semibold text-gray-700 mb-2">
                1. Time Domain Waveform (Signal Delay)
              </h4>
              <canvas
                ref={timeCanvasRef}
                id="time-domain-canvas"
                width={600}
                height={150}
                className="sim-canvas w-full"
              />
            </div>

            <div className="neumorphic-card p-4 rounded-xl">
              <h4 className="text-lg font-semibold text-gray-700 mb-2">
                2. Frequency Spectrum (FFT - High-Frequency Loss)
              </h4>
              <canvas
                ref={freqCanvasRef}
                id="frequency-canvas"
                width={600}
                height={150}
                className="sim-canvas w-full"
              />
            </div>
          </div>
        </div>
        <div className="text-center pt-4 border-t border-gray-300">
          <p id="wave-analysis-output" className={status.statusClass}>
            {status.statusMessage}
          </p>
        </div>
      </div>
    </div>
  )
}
