import type { ChatMessage } from '../../types'

export function MessageBubble({ message }: { message: ChatMessage }) {
  if (message.role === 'user') {
    return (
      <div className="bg-accent text-white rounded-lg px-4 py-3 max-w-[85%] self-end flex flex-col gap-1">
        <span className="font-secondary text-[0.6875rem] font-medium text-white/75">You</span>
        <p className="text-sm leading-relaxed">{message.content}</p>
      </div>
    )
  }

  return (
    <div className="bg-surface text-fg border border-border rounded-lg px-4 py-3 max-w-[85%] self-start flex flex-col gap-1">
      <span className="font-secondary text-[0.6875rem] font-medium text-accent">SHM Assistant</span>
      <p className="text-sm leading-relaxed text-fg-secondary">{message.content}</p>
    </div>
  )
}
