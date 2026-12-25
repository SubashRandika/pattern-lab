import { Component, Suspense } from 'react'
import type { ComponentType, ReactNode } from 'react'
import type { Places } from './plugin'
import { usePlugins } from './registry'

type BoxProps = { name: string; children: ReactNode }

class PluginBox extends Component<BoxProps, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() { return { failed: true } }
  componentDidCatch(error: Error) {
    console.error(`Plugin “${this.props.name}”:`, error)
  }
  render() {
    const { name, children } = this.props
    if (!this.state.failed) return children
    const again = () => this.setState({ failed: false })
    return (
      <p>{name} does not work. <button onClick={again}>Try again</button></p>
    )
  }
}

type PlaceProps<P extends keyof Places> = { name: P; give: Places[P] }

export function Place<P extends keyof Places>({ name, give }: PlaceProps<P>) {
  return usePlugins().map((plugin) => {
    const Part = plugin.parts[name] as ComponentType<Places[P]> | undefined
    return Part && (
      <PluginBox key={plugin.id} name={plugin.name}>
        <Suspense fallback={<p>{plugin.name} is loading…</p>}>
          <Part {...give} />
        </Suspense>
      </PluginBox>
    )
  })
}
