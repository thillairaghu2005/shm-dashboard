import { useEffect, useRef } from 'react'
import { Send } from 'lucide-react'
import { useView } from '../../hooks/useView'
import { useChat } from '../../hooks/useChat'
import { ViewHeader } from '../Shared/ViewHeader'
import { MessageBubble } from './MessageBubble'

const QUICK_PROMPTS = [
  'Why does high TOF indicate a crack?',
  'What does low Pulse Velocity mean?',
  'How does GPR complement ultrasonics?',
  'What causes high signal attenuation?',
]

export function ChatbotView() {
  const { activeView } = useView()
  const { messages, input, setInput, disabled, handleSubmit, submitQuery, inputRef } = useChat()
  const chatWindowRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (chatWindowRef.current) {
      chatWindowRef.current.scrollTop = chatWindowRef.current.scrollHeight
    }
  }, [messages])

  return (
    <div id="view-chatbot" className={`app-view flex flex-col gap-8${activeView === 'chatbot' ? ' active' : ''}`}>
      <ViewHeader
        title="SHM Expert Assistant"
        description="Query the local rule-based reference assistant regarding ultrasonic NDT metrics, crack detection, and complementary inspection methods."
        viewId="chatbot"
      />

      <div className="shm-panel p-5 sm:p-6 flex flex-col gap-5 max-w-3xl">
        <div
          id="chat-window"
          ref={chatWindowRef}
          role="log"
          aria-live="polite"
          aria-label="Assistant conversation"
          className="shm-well p-4 h-80 sm:h-96 overflow-y-auto flex flex-col gap-3"
        >
          {messages.map((message) => (
            <MessageBubble key={message.id} message={message} />
          ))}
        </div>

        <div className="flex flex-wrap gap-2" aria-label="Suggested questions">
          {QUICK_PROMPTS.map((prompt) => (
            <button
              type="button"
              key={prompt}
              disabled={disabled}
              onClick={() => submitQuery(prompt)}
              className="shm-btn-secondary px-3 py-1.5 text-xs font-secondary"
            >
              {prompt}
            </button>
          ))}
        </div>

        <form id="chat-form" onSubmit={handleSubmit} className="flex items-center gap-3">
          <label htmlFor="chat-input" className="sr-only">
            Ask a structural health monitoring question
          </label>
          <input
            type="text"
            id="chat-input"
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            disabled={disabled}
            placeholder="Ask a question about TOF, PV, attenuation, or GPR..."
            className="shm-input flex-1"
            required
          />
          <button
            type="submit"
            disabled={disabled}
            aria-label="Send message"
            className="shm-btn-primary h-10 px-4 text-sm shrink-0"
          >
            <Send className="w-4 h-4" strokeWidth={1.75} />
            <span className="hidden sm:inline">Send</span>
          </button>
        </form>
      </div>
    </div>
  )
}
