import { createContext, useCallback, useRef, useState, type ReactNode } from 'react'

interface NotificationContextValue {
  message: string
  visible: boolean
  showNotification: (message: string) => void
}

// eslint-disable-next-line react-refresh/only-export-components -- context object is consumed via useNotification()
export const NotificationContext = createContext<NotificationContextValue | null>(null)

export function NotificationProvider({ children }: { children: ReactNode }) {
  const [message, setMessage] = useState('')
  const [visible, setVisible] = useState(false)
  const timeoutRef = useRef<number | null>(null)

  const showNotification = useCallback((next: string) => {
    if (timeoutRef.current !== null) {
      window.clearTimeout(timeoutRef.current)
    }

    setMessage(next)
    setVisible(true)

    timeoutRef.current = window.setTimeout(() => {
      setVisible(false)
      timeoutRef.current = null
    }, 3000)
  }, [])

  return (
    <NotificationContext.Provider value={{ message, visible, showNotification }}>
      {children}
    </NotificationContext.Provider>
  )
}
