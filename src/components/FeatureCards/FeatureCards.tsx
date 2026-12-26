import type { ComponentType } from 'react'
import { Brain, CircuitBoard, Library, MessagesSquare } from 'lucide-react'
import { useView } from '../../hooks/useView'
import type { ViewId } from '../../types'

interface Feature {
  icon: ComponentType<{ className?: string; strokeWidth?: number }>
  title: string
  description: string
  viewId: ViewId
  actionLabel: string
}

const features: Feature[] = [
  {
    icon: Library,
    title: 'Research Library',
    description: 'Reference modules covering P-wave propagation, sensor coupling, and NDT standards.',
    viewId: 'library',
    actionLabel: 'Open library',
  },
  {
    icon: Brain,
    title: 'Signal Diagnostics',
    description: 'Rule-based anomaly triage paired with simulated wavelet scalogram classification.',
    viewId: 'ai-diagnosis',
    actionLabel: 'Open diagnostics',
  },
  {
    icon: MessagesSquare,
    title: 'Expert Chat',
    description: 'Interactive local assistant answering questions on TOF, PV, attenuation, and GPR.',
    viewId: 'chatbot',
    actionLabel: 'Open assistant',
  },
  {
    icon: CircuitBoard,
    title: 'Wave & Coverage Modeling',
    description: 'Simulate crack size, transducer frequency, and detour arrival paths on interactive canvases.',
    viewId: 'wave-analyzer',
    actionLabel: 'Open analyzer',
  },
]

export function FeatureCards() {
  const { setView } = useView()

  return (
    <section className="flex flex-col gap-5">
      <div className="flex flex-col gap-1">
        <h2 className="text-lg font-semibold tracking-tight text-fg">Inspection modules</h2>
        <p className="text-sm text-fg-secondary">
          Jump directly to any workflow in the monitoring suite.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {features.map((feature) => {
          const Icon = feature.icon
          return (
            <button
              type="button"
              key={feature.title}
              onClick={() => setView(feature.viewId, feature.title)}
              className="shm-panel p-5 text-left flex flex-col gap-3 hover:bg-subtle/60 transition-colors cursor-pointer"
            >
              <Icon className="w-5 h-5 text-accent" strokeWidth={1.75} />
              <div className="flex flex-col gap-1.5 flex-1">
                <h3 className="text-[0.9375rem] font-semibold text-fg">{feature.title}</h3>
                <p className="text-sm text-fg-secondary leading-relaxed">{feature.description}</p>
              </div>
              <span className="font-secondary text-xs font-medium text-accent pt-1">
                {feature.actionLabel}
              </span>
            </button>
          )
        })}
      </div>
    </section>
  )
}
