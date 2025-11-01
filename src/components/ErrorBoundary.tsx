import React, { Component, ErrorInfo, ReactNode } from 'react'
import { AlertTriangle } from 'lucide-react'

interface Props {
  children: ReactNode
  fallback?: ReactNode
}

interface State {
  hasError: boolean
  error?: Error
}

export class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error }
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('ErrorBoundary caught an error:', error, errorInfo)
  }

  render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback
      }

      return (
        <div className="flex min-h-screen items-center justify-center bg-secondary p-6">
          <div className="max-w-md text-center">
            <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-red-500/10">
              <AlertTriangle size={40} className="text-red-500" />
            </div>
            <h1 className="mb-3 font-heading text-3xl font-bold text-contrast">
              Something went wrong
            </h1>
            <p className="mb-6 text-contrast/70">
              We apologize for the inconvenience. Please try refreshing the page.
            </p>
            {this.state.error && process.env.NODE_ENV === 'development' && (
              <details className="mb-6 rounded-2xl border border-contrast/10 bg-muted/50 p-4 text-left">
                <summary className="cursor-pointer font-semibold text-contrast/80">
                  Error details
                </summary>
                <pre className="mt-2 overflow-auto text-xs text-contrast/60">
                  {this.state.error.toString()}
                  {this.state.error.stack}
                </pre>
              </details>
            )}
            <button
              onClick={() => window.location.reload()}
              className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 font-heading text-sm font-semibold uppercase tracking-wide text-white shadow-lg transition hover:-translate-y-0.5"
            >
              Refresh Page
            </button>
          </div>
        </div>
      )
    }

    return this.props.children
  }
}
