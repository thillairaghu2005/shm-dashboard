import { HelpCircle } from 'lucide-react'
import { useView } from '../../hooks/useView'
import { useNotification } from '../../hooks/useNotification'
import { guides } from '../../data/guides'
import { Hero } from '../Hero/Hero'
import { FeatureCards } from '../FeatureCards/FeatureCards'

export function Dashboard() {
  const { activeView } = useView()
  const { showNotification } = useNotification()

  return (
    <div id="view-dashboard" className={`app-view space-y-5${activeView === 'dashboard' ? ' active' : ''}`}>
      <div className="flex justify-between items-center border-b pb-4 mb-10">
        <h1
          className="text-4xl md:text-5xl font-extrabold tracking-tight text-gray-900 leading-tight"
          style={{ color: 'var(--primary-blue)' }}
        >
          System Dashboard
        </h1>
        <button
          onClick={() => showNotification(`GUIDE: ${guides.dashboard}`)}
          className="neumorphic-button text-sm px-4 py-2 flex items-center space-x-2 text-gray-600 hover:text-blue-600"
        >
          <HelpCircle className="w-4 h-4" />
          <span>Guide</span>
        </button>
      </div>

      <Hero />
      <FeatureCards />
    </div>
  )
}
