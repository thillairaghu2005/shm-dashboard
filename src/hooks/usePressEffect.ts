import { useEffect, useRef, useState } from 'react'

/** Mirrors the original's `classList.add('neumorphic-pressed')` + 300ms setTimeout removal pattern. */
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
