import { useRef, useState, type FormEvent } from 'react'
import type { ChatMessage } from '../types'
import { generateAIResponse } from '../utils/chat'

let nextId = 1

const initialMessages: ChatMessage[] = [
  {
    id: nextId++,
    role: 'ai',
    content:
      "Hello! I'm your Structural Health Monitoring Companion. How can I assist you with ultrasonic readings or NDT today?",
  },
]

export function useChat() {
  const [messages, setMessages] = useState<ChatMessage[]>(initialMessages)
  const [input, setInput] = useState('')
  const [disabled, setDisabled] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    const query = input.trim()
    if (!query) return

    const userMessageId = nextId++
    const loadingMessageId = nextId++

    setMessages((prev) => [
      ...prev,
      { id: userMessageId, role: 'user', content: query },
      { id: loadingMessageId, role: 'ai', content: '...', loading: true },
    ])
    setInput('')
    setDisabled(true)

    window.setTimeout(() => {
      const aiResponse = generateAIResponse(query)
      setMessages((prev) =>
        prev.map((m) => (m.id === loadingMessageId ? { id: m.id, role: 'ai', content: aiResponse } : m)),
      )
      setDisabled(false)
      inputRef.current?.focus()
    }, 1500)
  }

  return { messages, input, setInput, disabled, handleSubmit, inputRef }
}
