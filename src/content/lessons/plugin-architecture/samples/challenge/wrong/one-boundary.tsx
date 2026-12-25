import { Component, useSyncExternalStore } from 'react'
import type { ComponentType, ReactNode } from 'react'

export type Plugin = {
  id: string
  name: string
  Tile: ComponentType<{ degrees: number }>
}

export type Registry = {
  /** Adds a plugin, and returns a function that takes it away. */
  add: (plugin: Plugin) => () => void
  usePlugins: () => readonly Plugin[]
}

export function createRegistry(): Registry {
  let plugins: readonly Plugin[] = []
  const listeners = new Set<() => void>()

  function change(next: Plugin[]) {
    plugins = next.sort((a, b) => a.name.localeCompare(b.name))
    listeners.forEach((tell) => tell())
  }
  function subscribe(onChange: () => void) {
    listeners.add(onChange)
    return () => { listeners.delete(onChange) }
  }

  return {
    add(plugin) {
      if (plugins.some(({ id }) => id === plugin.id)) throw new Error(`“${plugin.id}” is taken.`)
      change([...plugins, plugin])
      return () => change(plugins.filter((one) => one !== plugin))
    },
    usePlugins: () => useSyncExternalStore(subscribe, () => plugins, () => plugins),
  }
}

type BoxProps = { name: string; children: ReactNode }

class TileBox extends Component<BoxProps, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() { return { failed: true } }
  render() { return this.state.failed ? <p>{this.props.name} does not work.</p> : this.props.children }
}

type Props = { registry: Registry; degrees: number }

/** The place for the tiles. */
export function Tiles({ registry, degrees }: Props) {
  const plugins = registry.usePlugins()
  return [<TileBox key="all" name={plugins.map(({ name }) => name).join(', ')}>{plugins.map(({ id, Tile }) => <Tile key={id} degrees={degrees} />)}</TileBox>]
}
