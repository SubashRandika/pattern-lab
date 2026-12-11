import { Component, type ReactNode } from 'react'

type Props = { fallback: (error: Error, retry: () => void) => ReactNode; children: ReactNode }
type State = { error: Error | null }

export class ErrorBoundary extends Component<Props, State> {
  state: State = { error: null }

  static getDerivedStateFromError(error: Error): State {
    return { error }
  }

  retry = () => this.setState({ error: null })

  render() {
    const { error } = this.state
    return error ? this.props.fallback(error, this.retry) : this.props.children
  }
}

export function SafeChart({ chart }: { chart: ReactNode }) {
  return (
    <ErrorBoundary fallback={(error, retry) => <p role="alert">{error.message} <button onClick={retry}>Try again</button></p>}>
      {chart}
    </ErrorBoundary>
  )
}
