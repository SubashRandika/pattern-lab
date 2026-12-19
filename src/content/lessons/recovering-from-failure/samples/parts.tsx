import { Component, type ReactNode } from 'react'

type Props = { fallback: (error: unknown) => ReactNode; children: ReactNode }

/** Shows `fallback` with the error, instead of its children, when one of them throws while rendering. */
export class Boundary extends Component<Props, { failed: boolean; error: unknown }> {
  state = { failed: false, error: null as unknown }
  static getDerivedStateFromError(error: unknown) {
    return { failed: true, error }
  }
  render() {
    return this.state.failed ? this.props.fallback(this.state.error) : this.props.children
  }
}

export const time = (ms: number) => new Date(ms).toLocaleTimeString('en-GB')
