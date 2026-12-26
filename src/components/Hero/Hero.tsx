import { ArrowRight } from 'lucide-react'
import { useView } from '../../hooks/useView'
import { HeroDiagram } from './HeroDiagram'

export function Hero() {
  const { setView } = useView()

  return (
    <section className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-center">
      <div className="lg:col-span-6 flex flex-col gap-5">
        <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-fg leading-snug">
          Inspect internal concrete integrity using simulated ultrasonic wave analysis.
        </h2>
        <p className="text-[0.9375rem] sm:text-base text-fg-secondary leading-relaxed max-w-xl">
          Evaluate Time of Flight delays, pulse velocity degradation, signal attenuation, and
          maintenance risk locally in the browser without requiring live field hardware.
        </p>
        <div className="flex flex-wrap items-center gap-3 pt-1">
          <button
            type="button"
            onClick={() => setView('metrics', 'Live NDT Data')}
            className="shm-btn-primary px-5 py-2.5 text-sm"
          >
            <span>Open Live NDT Data</span>
            <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
          </button>
          <button
            type="button"
            onClick={() => setView('coverage-map', 'Coverage Map')}
            className="shm-btn-secondary px-5 py-2.5 text-sm"
          >
            Inspect Coverage Map
          </button>
        </div>
      </div>

      <div className="lg:col-span-6">
        <HeroDiagram />
      </div>
    </section>
  )
}
