import { Info } from 'lucide-react'
import { useNotification } from '../../hooks/useNotification'

export function NotificationBox() {
  const { message, visible } = useNotification()

  return (
    <div
      id="notification-box"
      className={`neumorphic-card p-4 rounded-xl text-sm font-semibold text-gray-700 shadow-xl bg-white/90 ${visible ? 'show' : ''}`}
    >
      <div className="flex items-center space-x-2">
        <Info className="w-4 h-4 text-blue-500" />
        <span id="notification-message">{message}</span>
      </div>
    </div>
  )
}
