import { Component, type ErrorInfo, type ReactNode } from 'react'
import { report } from './report'

export class MapBoundary extends Component<{ children: ReactNode }, { error: Error | null }> {
  state: { error: Error | null } = { error: null }

  static getDerivedStateFromError(error: Error) {
    return { error }
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    report(error, info)
  }

  render() {
    if (!this.state.error) return this.props.children
    return <p role="alert">The map is not available.</p>
  }
}
