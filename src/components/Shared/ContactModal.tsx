import { useEffect, useRef, useState, type FormEvent } from 'react'
import { CheckCircle2, X } from 'lucide-react'

interface ContactModalProps {
  open: boolean
  onClose: () => void
}

export function ContactModal({ open, onClose }: ContactModalProps) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [organization, setOrganization] = useState('')
  const [notes, setNotes] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [submitted, setSubmitted] = useState(false)
  const nameInputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (!open) return
    const timer = window.setTimeout(() => nameInputRef.current?.focus(), 0)
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      window.clearTimeout(timer)
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [open, onClose])

  if (!open) return null

  const handleClose = () => {
    setError(null)
    setSubmitted(false)
    onClose()
  }

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault()
    const trimmedName = name.trim()
    const trimmedEmail = email.trim()

    if (!trimmedName) {
      setError('Enter your name to submit the request.')
      return
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Enter a valid work email address.')
      return
    }

    setError(null)
    setSubmitted(true)
  }

  return (
    <div
      className="shm-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-modal-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) handleClose()
      }}
    >
      <div className="shm-panel w-full max-w-md p-6 flex flex-col gap-5">
        <div className="flex items-start justify-between gap-4">
          <div className="flex flex-col gap-1">
            <h2 id="contact-modal-title" className="text-lg font-semibold text-fg">
              Request a system walkthrough
            </h2>
            <p className="text-sm text-fg-secondary">
              Prototype preview — submissions are confirmed locally and not sent to an external server.
            </p>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close dialog"
            className="shm-btn-ghost p-1.5 shrink-0"
          >
            <X className="w-4 h-4" strokeWidth={1.75} />
          </button>
        </div>

        {submitted ? (
          <div className="flex flex-col gap-4 py-2">
            <div className="flex items-start gap-2.5 text-sm text-status-success bg-status-success-bg rounded-lg p-3.5">
              <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0" strokeWidth={1.75} />
              <p>
                Demo request recorded locally for {name.trim()} ({email.trim()}).
              </p>
            </div>
            <button type="button" onClick={handleClose} className="shm-btn-primary px-4 py-2 text-sm w-fit self-end">
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
            <div>
              <label htmlFor="demo-name" className="shm-label">
                Full name
              </label>
              <input
                ref={nameInputRef}
                id="demo-name"
                type="text"
                className="shm-input"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>

            <div>
              <label htmlFor="demo-email" className="shm-label">
                Work email
              </label>
              <input
                id="demo-email"
                type="email"
                className="shm-input"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div>
              <label htmlFor="demo-org" className="shm-label">
                Organization (optional)
              </label>
              <input
                id="demo-org"
                type="text"
                className="shm-input"
                value={organization}
                onChange={(e) => setOrganization(e.target.value)}
              />
            </div>

            <div>
              <label htmlFor="demo-notes" className="shm-label">
                Monitoring scope (optional)
              </label>
              <textarea
                id="demo-notes"
                rows={3}
                className="shm-input resize-y"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Bridge deck, slab inspection, concrete column testing..."
              />
            </div>

            {error && (
              <p role="alert" className="text-sm text-status-error">
                {error}
              </p>
            )}

            <div className="flex items-center justify-end gap-2 pt-1">
              <button type="button" onClick={handleClose} className="shm-btn-secondary px-4 py-2 text-sm">
                Cancel
              </button>
              <button type="submit" className="shm-btn-primary px-4 py-2 text-sm">
                Submit request
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  )
}
