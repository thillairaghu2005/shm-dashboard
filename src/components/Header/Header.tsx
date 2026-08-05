import { Zap } from 'lucide-react'
import { useNotification } from '../../hooks/useNotification'

export function Header() {
  const { showNotification } = useNotification()

  return (
    <header id="header" className="sticky-header py-4 neumorphic-card rounded-none">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
        <div className="flex items-center space-x-2 text-xl font-bold text-gray-800">
          <Zap className="text-blue-600 w-6 h-6" />
          <span className="text-sm font-medium text-gray-500">
            Ultrasonic SHM Dashboard
          </span>
        </div>

        <button
          onClick={() =>
            showNotification('Contact us for a full system demo and partnership opportunities.')
          }
          className="px-6 py-2 text-sm font-semibold neumorphic-cta"
        >
          Contact for Demo
        </button>
      </div>
    </header>
  )
}
