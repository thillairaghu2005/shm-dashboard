import { Info, X } from 'lucide-react'
import { useNotification } from '../../hooks/useNotification'

export function NotificationBox() {
  const { message, visible, dismissNotification } = useNotification()

  return (
    <div
      id="notification-box"
      role="status"
      aria-live="polite"
      aria-atomic="true"
      className={`shm-toast${visible ? ' show' : ''}`}
    >
      <div className="flex items-center gap-2.5 text-sm text-fg">
        <Info className="w-4 h-4 text-accent shrink-0" strokeWidth={1.75} />
        <span id="notification-message" className="leading-snug flex-1">
          {message}
        </span>
        <button
          type="button"
          onClick={dismissNotification}
          aria-label="Dismiss notification"
          className="shm-btn-ghost p-1 shrink-0"
        >
          <X className="w-3.5 h-3.5" strokeWidth={1.75} />
        </button>
      </div>
    </div>
  )
}
