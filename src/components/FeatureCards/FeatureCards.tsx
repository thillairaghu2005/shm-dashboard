import type { ComponentType } from 'react'
import { Brain, CircuitBoard, Library, MessagesSquare } from 'lucide-react'

interface Feature {
  icon: ComponentType<{ className?: string }>
  iconColorClass: string
  title: string
  description: string
}

const features: Feature[] = [
  {
    icon: Library,
    iconColorClass: 'text-indigo-500',
    title: 'Research Library',
    description:
      'Digital content on ultrasonic wave principles, sensor deployment, and NDT standards.',
  },
  {
    icon: Brain,
    iconColorClass: 'text-red-500',
    title: 'Crack AI Classification',
    description: 'Time-Frequency analysis using CNNs for accurate classification of microcrack severity.',
  },
  {
    icon: MessagesSquare,
    iconColorClass: 'text-gray-500',
    title: '24/7 SHM Expert AI',
    description:
      'AI-driven assistance for real-time problem-solving and immediate support on sensor readings.',
  },
  {
    icon: CircuitBoard,
    iconColorClass: 'text-purple-500',
    title: 'Hardware Integration',
    description:
      'Interface design involving Arduino/ESP32 for signal generation, acquisition, and reliable data logging.',
  },
]

export function FeatureCards() {
  return (
    <section className="pt-10">
      <h3 className="text-3xl font-bold text-center mb-16 text-gray-800">Core Project Objectives</h3>
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
        {features.map((feature) => (
          <div key={feature.title} className="neumorphic-card p-6 text-center space-y-4">
            <feature.icon
              className={`w-10 h-10 ${feature.iconColorClass} mx-auto neumorphic-card p-3 rounded-xl`}
            />
            <h4 className="text-xl font-semibold text-gray-700">{feature.title}</h4>
            <p className="text-gray-600 text-sm">{feature.description}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
