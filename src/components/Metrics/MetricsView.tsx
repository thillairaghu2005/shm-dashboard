import { useState } from 'react'
import { Activity } from 'lucide-react'
import { useView } from '../../hooks/useView'
import { useMetrics } from '../../hooks/useMetrics'
import { ViewHeader } from '../Shared/ViewHeader'
import { MetricCard } from './MetricCard'

export function MetricsView() {
  const { activeView } = useView()
  const { register, onSubmit, cards, pressed } = useMetrics()
  const [formHint, setFormHint] = useState<string | null>(null)

  const handleFormSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    const form = event.currentTarget
    if (!form.checkValidity()) {
      setFormHint('Enter valid non-negative numeric values within the specified sensor ranges.')
      return
    }
    setFormHint(null)
    onSubmit(event)
  }

  return (
    <div id="view-metrics" className={`app-view flex flex-col gap-8${activeView === 'metrics' ? ' active' : ''}`}>
      <ViewHeader
        title="Live Ultrasonic Sensor Data"
        description="Input core NDT readings below to update simulated structural assessments across the dashboard and risk analyzer."
        viewId="metrics"
      />

      <section aria-label="Sensor readings" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {cards.map((card) => (
          <MetricCard
            key={card.id}
            id={card.id}
            label={card.label}
            unit={card.unit}
            value={card.value}
            thresholdHint={card.thresholdHint}
            status={card.status}
          />
        ))}
      </section>

      <section className="shm-panel p-6 flex flex-col gap-5" aria-labelledby="simulate-reading-heading">
        <div className="flex flex-col gap-1">
          <h2 id="simulate-reading-heading" className="text-base font-semibold text-fg">
            Simulate sensor reading
          </h2>
          <p className="text-sm text-fg-secondary">
            Values sync automatically to the Dashboard baseline and Risk &amp; Planner analyzer.
          </p>
        </div>

        <form
          id="instant-metrics-form"
          onSubmit={handleFormSubmit}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-end"
        >
          <div>
            <label htmlFor="input-inst-tof" className="shm-label">
              Time of Flight (μs)
            </label>
            <input
              type="number"
              id="input-inst-tof"
              min={0}
              max={1000}
              step={0.1}
              className="shm-input tabular-nums"
              required
              {...register('tof', { valueAsNumber: true, min: 0, max: 1000 })}
            />
          </div>

          <div>
            <label htmlFor="input-inst-pv" className="shm-label">
              Pulse Velocity (km/s)
            </label>
            <input
              type="number"
              id="input-inst-pv"
              min={0.5}
              max={8}
              step={0.01}
              className="shm-input tabular-nums"
              required
              {...register('pv', { valueAsNumber: true, min: 0.5, max: 8 })}
            />
          </div>

          <div>
            <label htmlFor="input-inst-attenuation" className="shm-label">
              Attenuation (dB)
            </label>
            <input
              type="number"
              id="input-inst-attenuation"
              min={0}
              max={100}
              step={0.1}
              className="shm-input tabular-nums"
              required
              {...register('attenuation', { valueAsNumber: true, min: 0, max: 100 })}
            />
          </div>

          <button
            type="submit"
            id="simulate-metrics-btn"
            className={`shm-btn-primary h-10 px-4 text-sm w-full${pressed ? ' scale-[0.99]' : ''}`}
          >
            <Activity className="w-4 h-4" strokeWidth={1.75} />
            <span>Simulate Reading</span>
          </button>
        </form>

        {formHint && (
          <p role="alert" className="text-sm text-status-error">
            {formHint}
          </p>
        )}
      </section>
    </div>
  )
}
