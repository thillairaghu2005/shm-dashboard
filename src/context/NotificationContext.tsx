import { createContext, useCallback, useEffect, useRef, useState, type ReactNode } from 'react'

interface NotificationContextValue {
  message: string
  visible: boolean
  showNotification: (message: string) => void
  dismissNotification: () => void
}

// eslint-disable-next-line react-refresh/only-export-components -- context object is consumed via useNotification()
export const NotificationContext = createContext<NotificationContextValue | null>(null)

export function NotificationProvider({ children }: { children: ReactNode }) {
  const [message, setMessage] = useState('')
  const [visible, setVisible] = useState(false)
  const timeoutRef = useRef<number | null>(null)

  const clearTimer = useCallback(() => {
    if (timeoutRef.current !== null) {
      window.clearTimeout(timeoutRef.current)
      timeoutRef.current = null
    }
  }, [])

  const showNotification = useCallback(
    (next: string) => {
      clearTimer()
      setMessage(next)
      setVisible(true)
      timeoutRef.current = window.setTimeout(() => {
        setVisible(false)
        timeoutRef.current = null
      }, 3200)
    },
    [clearTimer],
  )

  const dismissNotification = useCallback(() => {
    clearTimer()
    setVisible(false)
  }, [clearTimer])

  useEffect(() => clearTimer, [clearTimer])

  return (
    <NotificationContext.Provider value={{ message, visible, showNotification, dismissNotification }}>
      {children}
    </NotificationContext.Provider>
  )
}
