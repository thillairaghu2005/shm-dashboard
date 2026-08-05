import { Activity } from 'lucide-react'
import { useView } from '../../hooks/useView'
import { useMetrics } from '../../hooks/useMetrics'
import { ViewHeader } from '../Shared/ViewHeader'
import { MetricCard } from './MetricCard'

export function MetricsView() {
  const { activeView } = useView()
  const { register, onSubmit, cards, pressed } = useMetrics()

  return (
    <div id="view-metrics" className={`app-view space-y-8${activeView === 'metrics' ? ' active' : ''}`}>
      <ViewHeader title="Live Ultrasonic Sensor Data" viewId="metrics" />
      <p className="text-gray-600 max-w-3xl">
        Input core NDT metrics below to observe instantaneous AI status interpretation. This simulates a
        real-time sensor reading across various physical and chemical parameters. The system is designed
        for long-term trend analysis.
      </p>

      <div className="neumorphic-card p-8 space-y-8 max-w-6xl mx-auto">
        <div
          id="metric-viewer"
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7 gap-4 text-center"
        >
          {cards.map((card) => (
            <MetricCard
              key={card.id}
              id={card.id}
              label={card.label}
              unit={card.unit}
              value={card.value}
              status={card.status}
            />
          ))}
        </div>

        <form
          id="instant-metrics-form"
          onSubmit={onSubmit}
          className="flex flex-wrap items-end justify-center gap-4 pt-4 border-t border-gray-300"
        >
          <div className="w-full sm:w-1/4">
            <label htmlFor="input-inst-tof" className="block text-xs font-medium mb-1">
              Enter TOF (μs)
            </label>
            <input
              type="number"
              id="input-inst-tof"
              className="neumorphic-input text-sm"
              required
              {...register('tof', { valueAsNumber: true })}
            />
          </div>
          <div className="w-full sm:w-1/4">
            <label htmlFor="input-inst-pv" className="block text-xs font-medium mb-1">
              Enter PV (km/s)
            </label>
            <input
              type="number"
              id="input-inst-pv"
              step="0.1"
              className="neumorphic-input text-sm"
              required
              {...register('pv', { valueAsNumber: true })}
            />
          </div>
          <div className="w-full sm:w-1/4">
            <label htmlFor="input-inst-attenuation" className="block text-xs font-medium mb-1">
              Enter Attenuation (dB)
            </label>
            <input
              type="number"
              id="input-inst-attenuation"
              className="neumorphic-input text-sm"
              required
              {...register('attenuation', { valueAsNumber: true })}
            />
          </div>
          <button
            type="submit"
            id="simulate-metrics-btn"
            className={`w-full sm:w-auto px-6 py-2 font-bold neumorphic-cta${pressed ? ' neumorphic-pressed' : ''}`}
          >
            <Activity className="w-4 h-4 mr-2 inline-block" /> Simulate Reading
          </button>
        </form>
      </div>
    </div>
  )
}
