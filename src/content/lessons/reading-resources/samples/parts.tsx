import { Component, type ReactNode, useState } from 'react'

export function Player({ minutes }: { minutes: number }) {
  const [playing, setPlaying] = useState(false)
  return (
    <p>
      <button onClick={() => setPlaying(!playing)}>{playing ? 'Pause' : 'Play'}</button> {minutes} minutes
    </p>
  )
}

/** Shows `fallback` instead of its children when one of them throws while rendering. */
export class Boundary extends Component<{ fallback: ReactNode; children: ReactNode }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  render() {
    return this.state.failed ? this.props.fallback : this.props.children
  }
}
