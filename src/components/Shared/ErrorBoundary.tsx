import { Component, type ErrorInfo, type ReactNode } from 'react'
import { AlertCircle, RotateCcw } from 'lucide-react'

interface ErrorBoundaryProps {
  children: ReactNode
}

interface ErrorBoundaryState {
  hasError: boolean
  message: string
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false, message: '' }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      message: error.message || 'An unexpected rendering error occurred.',
    }
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('SHM Dashboard ErrorBoundary caught an error:', error, info)
  }

  private handleReload = () => {
    this.setState({ hasError: false, message: '' })
    window.location.reload()
  }

  render() {
    if (this.state.hasError) {
      return (
        <main className="min-h-screen flex items-center justify-center p-6 bg-canvas">
          <div className="shm-panel max-w-md w-full p-6 flex flex-col gap-4" role="alert">
            <div className="flex items-center gap-2 text-fg">
              <AlertCircle className="w-5 h-5 text-status-error shrink-0" strokeWidth={1.75} />
              <h1 className="text-lg font-semibold">Unable to render dashboard view</h1>
            </div>
            <p className="text-sm text-fg-secondary">{this.state.message}</p>
            <button type="button" onClick={this.handleReload} className="shm-btn-primary px-4 py-2 text-sm w-fit">
              <RotateCcw className="w-4 h-4" strokeWidth={1.75} />
              Reload application
            </button>
          </div>
        </main>
      )
    }

    return this.props.children
  }
}
