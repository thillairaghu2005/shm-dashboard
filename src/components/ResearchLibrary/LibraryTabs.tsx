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
    <div role="tablist" aria-label="Research library categories" className="flex flex-wrap gap-2">
      {tabs.map((tab) => {
        const isActive = category === tab.value
        const Icon = tab.icon
        return (
          <button
            type="button"
            key={tab.value}
            id={tab.id}
            role="tab"
            aria-selected={isActive}
            aria-controls={`panel-${tab.value}`}
            className={`shm-tab${isActive ? ' active' : ''}`}
            onClick={() => onSelect(tab.value)}
          >
            <Icon className="w-4 h-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
            <span>{tab.label}</span>
          </button>
        )
      })}
    </div>
  )
}
