import { Component, type ErrorInfo, type ReactNode } from 'react'
import { RefreshCw } from 'lucide-react'

type Props = { children: ReactNode }
type State = { hasError: boolean }

export class AppErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false }

  static getDerivedStateFromError(): State {
    return { hasError: true }
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Portfolio render failed', error, info.componentStack)
  }

  render() {
    if (this.state.hasError) {
      return (
        <main className="app-error section-shell" role="alert">
          <span>Application error</span>
          <h1>This view could not be loaded.</h1>
          <p>Refresh the page to retry loading the portfolio.</p>
          <button className="button primary" onClick={() => window.location.reload()}><RefreshCw /> Refresh page</button>
        </main>
      )
    }
    return this.props.children
  }
}
