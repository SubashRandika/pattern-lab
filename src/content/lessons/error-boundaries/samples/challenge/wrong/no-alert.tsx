import { Component, Fragment, useState, type ComponentType, type ErrorInfo, type ReactNode } from 'react'

export type Parts = {
  VanMap: ComponentType<{ id: string }>
  Suggestions: ComponentType<{ id: string }>
  /** Sends an error to the team, with the components it happened in. */
  report: (error: Error, where: string) => void
}

type BoundaryProps = { name: string; report: Parts['report']; children: ReactNode }

class PartBoundary extends Component<BoundaryProps, { failed: boolean }> {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    this.props.report(error, info.componentStack ?? '')
  }

  render() {
    if (!this.state.failed) return this.props.children
    return (
      <div className="error">
        <p>The {this.props.name} could not be shown.</p>
        <button onClick={() => this.setState({ failed: false })}>Try again</button>
      </div>
    )
  }
}

export function createParcelPage(parts: Parts) {
  const { VanMap, Suggestions, report } = parts

  return function ParcelPage() {
    const [id, setId] = useState('PX-1042')
    return (
      <>
        <nav>
          {['PX-1042', 'PX-2210'].map((p) => <button key={p} onClick={() => setId(p)}>{p}</button>)}
        </nav>
        <h1>Parcel {id}</h1>
        <p>Out for delivery, 14:00–16:00</p>
        <Fragment key={id}>
          <PartBoundary name="map" report={report}>
            <VanMap id={id} />
          </PartBoundary>
          <PartBoundary name="suggestions" report={report}>
            <Suggestions id={id} />
          </PartBoundary>
        </Fragment>
      </>
    )
  }
}
