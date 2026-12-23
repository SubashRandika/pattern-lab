import { Component, Suspense, use, type ReactNode } from 'react'

class Boundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() { return { failed: true } }
  render() {
    return this.state.failed ? <p role="alert">Your card did not load.</p> : this.props.children
  }
}

function BloodGroup({ group }: { group: Promise<string> }) {
  return <p>Blood group {use(group)}</p>
}

export function DonorCard({ group }: { group: Promise<string> }) {
  return (
    <Boundary>
      <Suspense fallback={<p>Loading your card…</p>}><BloodGroup group={group} /></Suspense>
    </Boundary>
  )
}
