import { Menu, X } from 'lucide-react'
import { useView } from '../../hooks/useView'
import { BrandMark } from '../Shared/BrandMark'

interface HeaderProps {
  onOpenContact: () => void
}

export function Header({ onOpenContact }: HeaderProps) {
  const { activeLabel, setView, mobileNavOpen, toggleMobileNav } = useView()

  return (
    <header id="header" className="sticky top-0 z-40 w-full bg-surface shadow-[0_1px_0_0_var(--border-subtle)]">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={toggleMobileNav}
            aria-expanded={mobileNavOpen}
            aria-controls="mobile-sidebar"
            aria-label={mobileNavOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="shm-btn-ghost p-2 lg:hidden shrink-0"
          >
            {mobileNavOpen ? (
              <X className="w-5 h-5" strokeWidth={1.75} />
            ) : (
              <Menu className="w-5 h-5" strokeWidth={1.75} />
            )}
          </button>

          <button
            type="button"
            onClick={() => setView('dashboard', 'Dashboard', { silent: true })}
            className="flex items-center gap-2.5 text-left min-w-0 rounded-md focus-visible:outline-2"
          >
            <BrandMark className="w-7 h-7 shrink-0" />
            <span className="text-[0.9375rem] font-semibold tracking-tight text-fg truncate">
              Ultrasonic SHM Dashboard
            </span>
          </button>

          <span className="hidden md:inline font-secondary text-xs font-medium text-fg-muted truncate pl-2">
            {activeLabel}
          </span>
        </div>

        <button
          type="button"
          onClick={onOpenContact}
          className="shm-btn-primary px-3.5 sm:px-4 py-2 text-xs sm:text-sm shrink-0 whitespace-nowrap"
        >
          Contact for Demo
        </button>
      </div>
    </header>
  )
}
