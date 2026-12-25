import type { Plugin } from './plugin'
import { register } from './registry'

type Loaders = Record<string, () => Promise<{ plugin: Plugin }>>

export async function loadPlugins(loaders: Loaders) {
  await Promise.all(Object.entries(loaders).map(async ([maker, load]) => {
    try {
      const { plugin } = await load()
      register(plugin)
    } catch (error) {
      console.error(`The plugin of ${maker} was not added.`, error)
    }
  }))
}

// loadPlugins({
//   Airo: () => import('./airo'),
//   Muddy: () => import('./muddy'),
// })
