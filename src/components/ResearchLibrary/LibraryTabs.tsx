import { AudioWaveform, Bot, Package } from 'lucide-react'
import type { LibraryCategory } from '../../types'

const tabs: { value: LibraryCategory; label: string; icon: typeof Bot; id: string }[] = [
  { value: 'ultrasonic', label: 'Ultrasonic Testing', icon: AudioWaveform, id: 'tab-ultrasonic' },
  { value: 'ai', label: 'AI/ML in SHM', icon: Bot, id: 'tab-ai' },
  { value: 'materials', label: 'Material Science', icon: Package, id: 'tab-materials' },
]

interface LibraryTabsProps {
  category: LibraryCategory
  onSelect: (category: LibraryCategory) => void
}

export function LibraryTabs({ category, onSelect }: LibraryTabsProps) {
  return (
    <div className="flex flex-wrap justify-center space-x-4 mb-8">
      {tabs.map((tab) => {
        const isActive = category === tab.value
        const Icon = tab.icon
        return (
          <button
            key={tab.value}
            id={tab.id}
            className={`filter-tab neumorphic-button${isActive ? ' active neumorphic-pressed' : ''}`}
            onClick={() => onSelect(tab.value)}
          >
            <Icon className="w-4 h-4 mr-2 inline-block" /> {tab.label}
          </button>
        )
      })}
    </div>
  )
}
