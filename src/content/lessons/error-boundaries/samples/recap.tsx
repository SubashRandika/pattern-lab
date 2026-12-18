import { Component, type ErrorInfo, type ReactNode } from 'react'
import { parcels } from './parcels'
import { Status, Suggestions } from './parts'
import { report } from './report'

class ErrorBoundary extends Component<{ fallback: ReactNode; children: ReactNode }, { error: Error | null }> {
  state: { error: Error | null } = { error: null }
  static getDerivedStateFromError(error: Error) { return { error } }
  componentDidCatch(error: Error, info: ErrorInfo) { report(error, info) }
  render() {
    if (!this.state.error) return this.props.children
    return <div role="alert">{this.props.fallback}<button onClick={() => this.setState({ error: null })}>Try again</button></div>
  }
}

export function ParcelPage() {
  const parcel = parcels['PX-1042']!
  return (
    <>
      <Status parcel={parcel} />
      <ErrorBoundary fallback={<p>Suggestions are not available.</p>}>
        <Suggestions parcel={parcel} />
      </ErrorBoundary>
    </>
  )
}
