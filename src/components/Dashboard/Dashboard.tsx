import { useMemo } from 'react'
import { useView } from '../../hooks/useView'
import { useSimulation } from '../../hooks/useSimulation'
import { computeDerivedMetrics, getMetricStatus, roundMetricValue } from '../../utils/metrics'
import { ViewHeader } from '../Shared/ViewHeader'
import { StatusBadge } from '../Shared/StatusBadge'
import { Hero } from '../Hero/Hero'
import { FeatureCards } from '../FeatureCards/FeatureCards'

export function Dashboard() {
  const { activeView, setView } = useView()
  const { confirmedTof, confirmedPv, confirmedAttenuation } = useSimulation()

  const summary = useMemo(() => {
    const derived = computeDerivedMetrics(confirmedTof, confirmedPv, confirmedAttenuation)
    return [
      {
        label: 'Time of Flight',
        value: `${roundMetricValue('tof', derived.tof)} μs`,
        status: getMetricStatus('tof', roundMetricValue('tof', derived.tof), 80, 120),
      },
      {
        label: 'Pulse Velocity',
        value: `${roundMetricValue('pv', derived.pv)} km/s`,
        status: getMetricStatus('pv', roundMetricValue('pv', derived.pv), 3.8, 4.5),
      },
      {
        label: 'Signal Attenuation',
        value: `${roundMetricValue('attenuation', derived.attenuation)} dB`,
        status: getMetricStatus('attenuation', roundMetricValue('attenuation', derived.attenuation), 10, 18),
      },
      {
        label: 'Est. Crack Depth',
        value: `${roundMetricValue('depth', derived.depth)} mm`,
        status: getMetricStatus('depth', roundMetricValue('depth', derived.depth), 0.5, 2.0),
      },
    ]
  }, [confirmedTof, confirmedPv, confirmedAttenuation])

  return (
    <div
      id="view-dashboard"
      className={`app-view flex flex-col gap-10${activeView === 'dashboard' ? ' active' : ''}`}
    >
      <ViewHeader
        title="System Dashboard"
        description="Simulated ultrasonic non-destructive testing workspace for concrete structural monitoring."
        viewId="dashboard"
      />

      <Hero />

      <section className="flex flex-col gap-4" aria-label="Current simulation baseline">
        <div className="flex items-center justify-between gap-3">
          <h2 className="text-lg font-semibold tracking-tight text-fg">Active simulation baseline</h2>
          <button
            type="button"
            onClick={() => setView('metrics', 'Live NDT Data')}
            className="font-secondary text-xs font-medium text-accent hover:underline"
          >
            Adjust sensor readings
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {summary.map((item) => (
            <div key={item.label} className="shm-panel p-5 flex flex-col gap-2">
              <span className="font-secondary text-xs font-medium text-fg-muted">{item.label}</span>
              <span className="text-2xl font-semibold tracking-tight text-fg tabular-nums">
                {item.value}
              </span>
              <div className="pt-0.5">
                <StatusBadge tone={item.status.tone}>{item.status.statusText}</StatusBadge>
              </div>
            </div>
          ))}
        </div>
      </section>

      <FeatureCards />
    </div>
  )
}
