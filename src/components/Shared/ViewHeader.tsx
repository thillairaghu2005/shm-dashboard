import { HelpCircle } from 'lucide-react'
import { useNotification } from '../../hooks/useNotification'
import { guides } from '../../data/guides'
import type { ViewId } from '../../types'

interface ViewHeaderProps {
  title: string
  viewId: ViewId
}

export function ViewHeader({ title, viewId }: ViewHeaderProps) {
  const { showNotification } = useNotification()

  const handleGuide = () => {
    showNotification(`GUIDE: ${guides[viewId]}`)
  }

  return (
    <div className="flex justify-between items-center border-b pb-4 mb-4">
      <h2 className="text-4xl font-bold tracking-tight text-gray-900">{title}</h2>
      <button
        onClick={handleGuide}
        className="neumorphic-button text-sm px-4 py-2 flex items-center space-x-2 text-gray-600 hover:text-blue-600"
      >
        <HelpCircle className="w-4 h-4" />
        <span>Guide</span>
      </button>
    </div>
  )
}
