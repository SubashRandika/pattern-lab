import { act, useState } from 'react'
import type { Check, CheckTools } from '@/content/challenge'
import type * as Solution from './solution/plugins'

type Plugin = Solution.Plugin

const plain = (name: string): Plugin => ({ id: name.toLowerCase(), name, Tile: ({ degrees }) => <p>{name}: {degrees} degrees</p> })
const broken: Plugin = { id: 'mist', name: 'Mist', Tile: () => { throw new Error('No water') } }
const counter: Plugin = {
  id: 'fan', name: 'Fan',
  Tile() {
    const [speed, setSpeed] = useState(1)
    return <button onClick={() => setSpeed(speed + 1)}>Fan speed {speed}</button>
  },
}

export default function checks({ createRegistry, Tiles }: typeof Solution): Check[] {
  /** A panel with a roof button, and the plugins that are there from the beginning. */
  function setUp(t: CheckTools, ...first: Plugin[]) {
    const registry = createRegistry()
    const removers = first.map((plugin) => registry.add(plugin))
    function Panel() {
      const [degrees, setDegrees] = useState(24)
      return (
        <>
          <button onClick={() => setDegrees(25)}>Roof</button>
          <Tiles registry={registry} degrees={degrees} />
        </>
      )
    }
    t.render(<Panel />)
    return {
      add: (plugin: Plugin) => act(async () => { registry.add(plugin) }),
      remove: (index: number) => act(async () => removers[index]!()),
      offer: (plugin: Plugin) => act(async () => { try { registry.add(plugin) } catch { /* refusing is right */ } }),
      sees: (text: string) => document.body.textContent?.includes(text) ?? false,
    }
  }

  return [
    {
      name: 'Tiles show what the panel gives them',
      async run(t) {
        const panel = setUp(t, plain('Air'))
        await t.user.click(t.screen.getByRole('button', { name: 'Roof' }))
        t.expect(panel.sees('Air: 25 degrees'), 'It is 25 degrees now, and the tile “Air” does not say so.')
      },
    },
    {
      name: 'A plugin that comes later appears',
      async run(t) {
        const panel = setUp(t, plain('Air'))
        await panel.add(plain('Soil'))
        t.expect(panel.sees('Soil: 24 degrees'), 'The plugin “Soil” was added while the panel was open. Its tile is not there.')
      },
    },
    {
      name: 'A plugin that leaves is gone, and the others keep their state',
      async run(t) {
        const panel = setUp(t, plain('Air'), counter)
        await t.user.click(t.screen.getByRole('button', { name: /Fan speed/ }))
        await panel.remove(0)
        t.expect(!panel.sees('Air:'), 'The plugin “Air” was taken away. Its tile is still there.')
        t.expect(panel.sees('Fan speed 2'), 'The fan ran at speed 2. When “Air” left, the tile of the fan began again.')
      },
    },
    {
      name: 'A tile that fails harms nobody else, and the panel says which it is',
      async run(t) {
        const panel = setUp(t, plain('Air'))
        await panel.add(broken)
        t.expect(panel.sees('Roof'), 'The tile “Mist” failed, and the button for the roof is gone.')
        t.expect(panel.sees('Air: 24 degrees'), 'The tile “Mist” failed, and the tile “Air” is gone too.')
        t.expect(panel.sees('Mist'), 'The tile “Mist” failed. Nothing on the panel says so.')
      },
    },
    {
      name: 'A tile can have state of its own, also when it comes later',
      async run(t) {
        const panel = setUp(t, plain('Air'))
        await panel.add(counter)
        t.expect(panel.sees('Fan speed 1'), 'The tile “Fan” uses `useState`, and came later. It is not there.')
        await t.user.click(t.screen.getByRole('button', { name: /Fan speed/ }))
        t.expect(panel.sees('Fan speed 2'), 'The tile “Fan” was clicked, and its speed is not 2.')
      },
    },
    {
      name: 'The tiles stand in the order of their names',
      async run(t) {
        const panel = setUp(t, plain('Wind'))
        await panel.add(plain('Air'))
        const text = document.body.textContent ?? ''
        t.expect(panel.sees('Air:') && panel.sees('Wind:') && text.indexOf('Air:') < text.indexOf('Wind:'), '“Wind” came first and “Air” second. “Air” should stand before “Wind”.')
      },
    },
    {
      name: 'A second plugin with the same id is refused',
      async run(t) {
        const panel = setUp(t, plain('Air'))
        await panel.offer({ ...plain('Hot air'), id: 'air' })
        await t.user.click(t.screen.getByRole('button', { name: 'Roof' }))
        t.expect(!panel.sees('Hot air:'), '“Hot air” has the same id as “Air”. It was added all the same.')
        t.expect(panel.sees('Air: 25'), '“Air” was there first, and is gone now.')
      },
    },
  ]
}
