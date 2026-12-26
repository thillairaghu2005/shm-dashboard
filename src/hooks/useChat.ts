import { useEffect, useRef, useState, type FormEvent } from 'react'
import type { ChatMessage } from '../types'
import { generateAIResponse } from '../utils/chat'

let nextId = 1

const initialMessages: ChatMessage[] = [
  {
    id: nextId++,
    role: 'ai',
    content:
      'Hello. I am the local SHM reference assistant. Ask about ultrasonic Time of Flight (TOF), Pulse Velocity (PV), attenuation, cracks, voids, or GPR.',
  },
]

export function useChat() {
  const [messages, setMessages] = useState<ChatMessage[]>(initialMessages)
  const [input, setInput] = useState('')
  const [disabled, setDisabled] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)
  const timeoutRef = useRef<number | null>(null)

  useEffect(() => {
    return () => {
      if (timeoutRef.current !== null) {
        window.clearTimeout(timeoutRef.current)
      }
    }
  }, [])

  const submitQuery = (raw: string) => {
    const query = raw.trim()
    if (!query || disabled) return

    const userMessageId = nextId++
    const loadingMessageId = nextId++

    setMessages((prev) => [
      ...prev,
      { id: userMessageId, role: 'user', content: query },
      { id: loadingMessageId, role: 'ai', content: 'Analyzing query...', loading: true },
    ])
    setInput('')
    setDisabled(true)

    if (timeoutRef.current !== null) {
      window.clearTimeout(timeoutRef.current)
    }

    timeoutRef.current = window.setTimeout(() => {
      const aiResponse = generateAIResponse(query)
      setMessages((prev) =>
        prev.map((m) => (m.id === loadingMessageId ? { id: m.id, role: 'ai', content: aiResponse } : m)),
      )
      setDisabled(false)
      timeoutRef.current = null
      inputRef.current?.focus()
    }, 650)
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    submitQuery(input)
  }

  return { messages, input, setInput, disabled, handleSubmit, submitQuery, inputRef }
}
