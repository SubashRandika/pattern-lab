import { Component, type ReactNode, Suspense } from 'react'

class Boundary extends Component<{ fallback: ReactNode; children: ReactNode }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  render() {
    return this.state.failed ? this.props.fallback : this.props.children
  }
}

/** A part of the page that loads on its own, and fails on its own: an error boundary and a Suspense boundary in one place. */
export function Part({ name, children }: { name: string; children: ReactNode }) {
  return (
    <Boundary fallback={<p role="alert">The {name} could not be loaded.</p>}>
      <Suspense fallback={<p role="status">Loading the {name}…</p>}>{children}</Suspense>
    </Boundary>
  )
}
