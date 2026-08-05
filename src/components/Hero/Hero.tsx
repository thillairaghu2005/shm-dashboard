import type { SyntheticEvent } from 'react'
import { useView } from '../../hooks/useView'

const FALLBACK_IMAGE = 'https://placehold.co/400x300/e0e5ec/2a3e59?text=Ultrasonic+SHM+Diagram'

function handleImageError(e: SyntheticEvent<HTMLImageElement>) {
  e.currentTarget.onerror = null
  e.currentTarget.src = FALLBACK_IMAGE
}

export function Hero() {
  const { setView } = useView()

  return (
    <section className="pb-10 grid lg:grid-cols-2 gap-16 items-center">
      <div className="space-y-6">
        <h2 className="text-4xl font-extrabold tracking-tight text-gray-900">
          Detect Cracks Early. Prevent Disasters.
        </h2>
        <p className="text-xl text-gray-600">
          InfraScan Pro is a smart system identifying internal concrete flaws by analyzing ultrasonic
          wave delays, ensuring structural integrity and public safety.
        </p>
        <button
          onClick={() => setView('metrics', 'Live NDT Data')}
          className="mt-4 px-8 py-3 text-lg font-bold neumorphic-cta"
        >
          Explore Now
        </button>
      </div>

      <div className="neumorphic-card p-4 mx-auto max-w-sm w-full lg:max-w-md">
        <div>
          <div>
            <img
              src="/img/img1.png"
              alt="Ultrasonic SHM System Diagram"
              className="w-full h-full object-cover"
              onError={handleImageError}
            />
          </div>
        </div>
      </div>
    </section>
  )
}
