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
  const plugins: Plugin[] = []
  return {
    add(plugin) {
      plugins.push(plugin)
      return () => {}
    },
    usePlugins: () => plugins,
  }
}

type Props = { registry: Registry; degrees: number }

/** The place for the tiles. */
export function Tiles({ registry, degrees }: Props) {
  return registry.usePlugins().map(({ id, Tile }) => {
    const tile = Tile as (props: { degrees: number }) => ReactNode
    return <div key={id}>{tile({ degrees })}</div>
  })
}
