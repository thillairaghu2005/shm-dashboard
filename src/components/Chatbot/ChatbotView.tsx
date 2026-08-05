import { useEffect, useRef } from 'react'
import { Send } from 'lucide-react'
import { useView } from '../../hooks/useView'
import { useChat } from '../../hooks/useChat'
import { ViewHeader } from '../Shared/ViewHeader'
import { MessageBubble } from './MessageBubble'

export function ChatbotView() {
  const { activeView } = useView()
  const { messages, input, setInput, disabled, handleSubmit, inputRef } = useChat()
  const chatWindowRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (chatWindowRef.current) {
      chatWindowRef.current.scrollTop = chatWindowRef.current.scrollHeight
    }
  }, [messages])

  return (
    <div id="view-chatbot" className={`app-view space-y-8${activeView === 'chatbot' ? ' active' : ''}`}>
      <ViewHeader title="SHM Expert AI Assistant" viewId="chatbot" />
      <p className="text-gray-600 max-w-3xl">
        Ask the AI a quick question about concrete NDT, ultrasonic wave behavior, or sensor setup (e.g.,
        "Why does high TOF indicate a crack?"). This assistant is trained on the full technical
        documentation.
      </p>

      <div className="lg:w-2/3 mx-auto neumorphic-card p-6 md:p-8 space-y-6">
        <div id="chat-window" ref={chatWindowRef} className="p-4 space-y-4 flex flex-col">
          {messages.map((message) => (
            <MessageBubble key={message.id} message={message} />
          ))}
        </div>

        <form id="chat-form" onSubmit={handleSubmit} className="flex space-x-4">
          <input
            type="text"
            id="chat-input"
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            disabled={disabled}
            placeholder="Ask your structural health question..."
            className="neumorphic-input flex-grow"
            required
          />
          <button type="submit" className="neumorphic-cta px-4 py-2 font-semibold rounded-xl">
            <Send className="w-5 h-5" />
          </button>
        </form>
      </div>
    </div>
  )
}
