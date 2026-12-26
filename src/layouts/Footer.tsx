import { Cpu, ShieldCheck, Users } from 'lucide-react'

export function Footer() {
  return (
    <footer className="mt-16 pt-8 flex flex-col gap-4">
      <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-fg-muted font-secondary">
        <span className="inline-flex items-center gap-1.5">
          <ShieldCheck className="w-3.5 h-3.5 shrink-0" strokeWidth={1.75} />
          Simulated NDT inspection data
        </span>
        <span className="inline-flex items-center gap-1.5">
          <Cpu className="w-3.5 h-3.5 shrink-0" strokeWidth={1.75} />
          Local deterministic analysis models
        </span>
        <span className="inline-flex items-center gap-1.5">
          <Users className="w-3.5 h-3.5 shrink-0" strokeWidth={1.75} />
          Built for structural engineering workflows
        </span>
      </div>

      <p className="text-xs text-fg-muted font-secondary">
        &copy; 2026 Ultrasonic SHM Dashboard. Prototype environment — all readings are simulated locally.
      </p>
    </footer>
  )
}
