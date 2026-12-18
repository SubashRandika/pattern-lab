import { Component, type ReactNode } from 'react'
import { parcels } from './parcels'
import { Status, Suggestions } from './parts'

class ErrorBoundary extends Component<{ fallback: ReactNode; children: ReactNode }, { failed: boolean }> {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  render() {
    return this.state.failed ? this.props.fallback : this.props.children
  }
}

export function ParcelPage() {
  const parcel = parcels['PX-1042']!
  return (
    <>
      <h1>Parcel {parcel.id}</h1>
      <Status parcel={parcel} />
      <ErrorBoundary fallback={<p>Suggestions are not available.</p>}>
        <Suggestions parcel={parcel} />
      </ErrorBoundary>
    </>
  )
}
