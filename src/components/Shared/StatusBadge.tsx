export type StatusTone = 'neutral' | 'success' | 'warning' | 'error' | 'info'

const toneClasses: Record<StatusTone, string> = {
  neutral: 'bg-subtle text-fg-secondary',
  success: 'bg-status-success-bg text-status-success',
  warning: 'bg-status-warning-bg text-status-warning',
  error: 'bg-status-error-bg text-status-error',
  info: 'bg-status-info-bg text-status-info',
}

interface StatusBadgeProps {
  tone?: StatusTone
  children: string
  className?: string
}

export function StatusBadge({ tone = 'neutral', children, className = '' }: StatusBadgeProps) {
  return (
    <span
      className={`inline-flex items-center px-2 py-0.5 rounded font-secondary text-xs font-medium whitespace-nowrap ${toneClasses[tone]} ${className}`}
    >
      {children}
    </span>
  )
}
