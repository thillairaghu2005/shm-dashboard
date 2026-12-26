import { useEffect, useRef, useState } from 'react'

/** Provides brief pressed-state feedback after form submissions or analysis triggers. */
export function usePressEffect() {
  const [pressed, setPressed] = useState(false)
  const timeoutRef = useRef<number | null>(null)

  useEffect(() => {
    return () => {
      if (timeoutRef.current !== null) window.clearTimeout(timeoutRef.current)
    }
  }, [])

  const trigger = () => {
    setPressed(true)
    if (timeoutRef.current !== null) window.clearTimeout(timeoutRef.current)
    timeoutRef.current = window.setTimeout(() => setPressed(false), 300)
  }

  return { pressed, trigger }
}
