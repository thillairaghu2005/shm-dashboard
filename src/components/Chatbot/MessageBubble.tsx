import type { ChatMessage } from '../../types'

export function MessageBubble({ message }: { message: ChatMessage }) {
  if (message.role === 'user') {
    return (
      <div className="user-message p-3 shadow-md">
        <p className="font-semibold text-sm mb-1">You:</p>
        <p>{message.content}</p>
      </div>
    )
  }

  return (
    <div className="ai-message p-3 shadow-md">
      <p className="font-semibold text-sm mb-1 text-blue-700">InfraScan AI:</p>
      <p>{message.content}</p>
    </div>
  )
}
