import { SignalHigh } from 'lucide-react'
import { useScalogram } from '../../hooks/useScalogram'
import { signalTypeOptions } from '../../data/scalogram'
import { SelectOptions } from '../Shared/SelectOptions'
import { StatusBadge } from '../Shared/StatusBadge'
import type { SignalType } from '../../types'

const HEAT_COLS = 28
const HEAT_ROWS = 7

/** Deterministic monochrome/navy intensity matrix representing a simulated time-frequency scalogram. */
function buildScalogramCells(signalType: SignalType | null): number[][] {
  return Array.from({ length: HEAT_ROWS }, (_, row) =>
    Array.from({ length: HEAT_COLS }, (_, col) => {
      if (!signalType) return 0.08
      const normX = col / (HEAT_COLS - 1)
      const normY = row / (HEAT_ROWS - 1)

      if (signalType === 'healthy') {
        const band = Math.exp(-Math.pow((normY - 0.5) / 0.19, 2))
        const arrival = Math.exp(-Math.pow((normX - 0.36) / 0.16, 2))
        return Math.min(1, 0.06 + band * arrival * 0.92)
      }
      if (signalType === 'microcrack') {
        const primary = Math.exp(-Math.pow((normY - 0.52) / 0.24, 2)) * Math.exp(-Math.pow((normX - 0.52) / 0.2, 2))
        const scatter = Math.exp(-Math.pow((normY - 0.22) / 0.2, 2)) * Math.exp(-Math.pow((normX - 0.66) / 0.18, 2)) * 0.65
        return Math.min(1, 0.08 + primary * 0.78 + scatter)
      }
      // severe
      const noise = ((Math.sin(col * 1.9 + row * 2.7) + 1) / 2) * 0.42
      const lateEnergy = Math.exp(-Math.pow((normX - 0.74) / 0.22, 2)) * 0.52
      return Math.min(1, 0.08 + noise + lateEnergy * (0.3 + normY * 0.7))
    }),
  )
}

export function ScalogramSection() {
  const {
    signalType,
    setSignalType,
    analyzedType,
    visualText,
    prediction,
    predictionTone,
    predictionColorClass,
    confidenceText,
    generateScalogram,
  } = useScalogram()

  const matrix = buildScalogramCells(analyzedType)

  return (
    <section className="flex flex-col gap-5" aria-labelledby="scalogram-heading">
      <div className="flex flex-col gap-1">
        <h2 id="scalogram-heading" className="text-lg font-semibold tracking-tight text-fg">
          Scalogram simulator (CNN input representation)
        </h2>
        <p className="text-sm text-fg-secondary max-w-2xl">
          Simulated time-frequency energy map illustrating how wavelet transforms expose arrival shifts and high-frequency scattering.
        </p>
      </div>

      <div className="shm-panel p-6 flex flex-col gap-6">
        <div className="grid sm:grid-cols-12 gap-4 items-end">
          <div className="sm:col-span-8">
            <label htmlFor="signal-type" className="shm-label">
              Waveform condition
            </label>
            <select
              id="signal-type"
              className="shm-input cursor-pointer"
              value={signalType}
              onChange={(e) => setSignalType(e.target.value as SignalType)}
            >
              <SelectOptions options={signalTypeOptions} />
            </select>
          </div>
          <div className="sm:col-span-4">
            <button
              type="button"
              onClick={generateScalogram}
              className="shm-btn-primary w-full h-10 text-sm"
            >
              <SignalHigh className="w-4 h-4" strokeWidth={1.75} />
              <span>Analyze Waveform</span>
            </button>
          </div>
        </div>

        <div id="scalogram-output" className="flex flex-col gap-4">
          <div
            role="img"
            aria-label={
              analyzedType
                ? `Simulated scalogram energy matrix for ${prediction}`
                : 'Empty scalogram matrix awaiting waveform analysis'
            }
            className="shm-well p-4 flex flex-col gap-2"
          >
            <div className="flex items-center justify-between text-[0.6875rem] font-secondary text-fg-muted">
              <span>High frequency</span>
              <span>Simulated energy density</span>
            </div>
            <div className="grid gap-1" style={{ gridTemplateColumns: `repeat(${HEAT_COLS}, minmax(0, 1fr))` }}>
              {matrix.flatMap((row, rIdx) =>
                row.map((intensity, cIdx) => (
                  <div
                    key={`${rIdx}-${cIdx}`}
                    className="h-4 sm:h-5 rounded-[2px]"
                    style={{
                      backgroundColor: analyzedType
                        ? `rgba(30, 58, 95, ${intensity.toFixed(2)})`
                        : 'rgba(148, 163, 184, 0.18)',
                    }}
                  />
                )),
              )}
            </div>
            <div className="flex items-center justify-between text-[0.6875rem] font-secondary text-fg-muted">
              <span>Low frequency</span>
              <span>Time progression (t)</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-col gap-1">
              <div className="flex items-center gap-2">
                <p id="ai-prediction" className={`text-lg font-semibold ${predictionColorClass}`}>
                  {prediction}
                </p>
                {analyzedType && <StatusBadge tone={predictionTone}>Simulated</StatusBadge>}
              </div>
              <p id="scalogram-visual" className="text-sm text-fg-secondary">
                {visualText}
              </p>
            </div>
            <p id="ai-confidence" className="font-secondary text-xs font-medium text-fg-muted tabular-nums">
              {confidenceText}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
