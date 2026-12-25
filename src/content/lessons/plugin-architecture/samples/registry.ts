import { useSyncExternalStore } from 'react'
import type { Plugin } from './plugin'

let plugins: readonly Plugin[] = []
const listeners = new Set<() => void>()

function change(next: Plugin[]) {
  plugins = next.sort((a, b) => a.name.localeCompare(b.name))
  listeners.forEach((tell) => tell())
}

/** Adds a plugin, and returns a function that takes it away. */
export function register(plugin: Plugin) {
  if (plugins.some(({ id }) => id === plugin.id)) {
    throw new Error(`There is already a plugin with the id “${plugin.id}”.`)
  }
  change([...plugins, plugin])
  return () => change(plugins.filter((one) => one !== plugin))
}

function subscribe(onChange: () => void) {
  listeners.add(onChange)
  return () => { listeners.delete(onChange) }
}

export function usePlugins() {
  return useSyncExternalStore(subscribe, () => plugins, () => plugins)
}
