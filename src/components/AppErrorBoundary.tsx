import { Component, type ErrorInfo, type ReactNode } from 'react'

interface AppErrorBoundaryProps {
  children: ReactNode
}

interface AppErrorBoundaryState {
  hasError: boolean
}

export class AppErrorBoundary extends Component<AppErrorBoundaryProps, AppErrorBoundaryState> {
  state: AppErrorBoundaryState = { hasError: false }

  static getDerivedStateFromError(): AppErrorBoundaryState {
    return { hasError: true }
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Unhandled application error', error, errorInfo)
  }

  render() {
    if (this.state.hasError) {
      return (
        <main role="alert">
          <h1>Não foi possível carregar esta página.</h1>
          <p>Tente recarregar. Se o problema continuar, entre em contato com a barbearia.</p>
          <button type="button" onClick={() => window.location.reload()}>
            Recarregar página
          </button>
        </main>
      )
    }

    return this.props.children
  }
}
