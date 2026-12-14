import type { Scene } from '@/engines/viz/scene-schema'

const page = (from: number, to: number) => ({ sample: 'dashboard.tsx', lines: [from, to] as [number, number] })
const units = (from: number, to: number) => ({ sample: 'units.tsx', lines: [from, to] as [number, number] })
const rendering = { status: 'rendering' } as const
const skipped = { status: 'skipped' } as const

export const scene: Scene = {
  nodes: [
    { id: 'app', kind: 'component', label: 'App', shape: 'frame', at: [1.6, 0], about: 'Arranges the page. It holds no state, and passes Header and Dashboard to UnitProvider as children.' },
    { id: 'provider', kind: 'component', label: 'UnitProvider', shape: 'square', at: [1.6, 1], about: 'Owns the unit in state, and provides it through UnitContext. It shows its children as it got them.' },
    { id: 'context', kind: 'context', label: 'UnitContext', shape: 'ring', at: [3.2, 1], about: 'Carries the unit to every component inside UnitProvider that reads it, however deep.' },
    { id: 'header', kind: 'component', label: 'Header', at: [0.4, 2.1], about: 'Layout. It reads nothing from the context.' },
    { id: 'dashboard', kind: 'component', label: 'Dashboard', at: [2.4, 2.1], about: 'Layout. It draws a CityCard for each city, and reads nothing from the context.' },
    { id: 'switch', kind: 'component', label: 'UnitSwitch', shape: 'triangle', at: [0.4, 3.3], about: 'Reads the unit for its label, and changes it through useSetUnit.' },
    { id: 'card', kind: 'component', label: 'CityCard', shape: 'bar', at: [1.6, 3.3], about: 'One for each city. It passes the temperature on, and knows nothing about units.' },
    { id: 'oslo', kind: 'component', label: 'Temperature', shape: 'circle', at: [2.6, 3.3], about: 'The temperature in Oslo. It reads the unit from the context.' },
    { id: 'lisbon', kind: 'component', label: 'Temperature', shape: 'circle', at: [3.6, 3.3], about: 'The temperature in Lisbon. It reads the unit from the context too.' },
  ],
  edges: [
    { id: 'app-provider', from: 'app', to: 'provider', kind: 'renders' },
    { id: 'provide', from: 'provider', to: 'context', kind: 'context' },
    { id: 'show-header', from: 'provider', to: 'header', kind: 'renders' },
    { id: 'show-dashboard', from: 'provider', to: 'dashboard', kind: 'renders' },
    { id: 'header-switch', from: 'header', to: 'switch', kind: 'renders' },
    { id: 'dashboard-card', from: 'dashboard', to: 'card', kind: 'renders' },
    { id: 'card-oslo', from: 'card', to: 'oslo', kind: 'renders' },
    { id: 'card-lisbon', from: 'card', to: 'lisbon', kind: 'renders' },
    { id: 'read-switch', from: 'context', to: 'switch', kind: 'context' },
    { id: 'read-oslo', from: 'context', to: 'oslo', kind: 'context' },
    { id: 'read-lisbon', from: 'context', to: 'lisbon', kind: 'context' },
    { id: 'change', from: 'switch', to: 'provider', kind: 'event' },
  ],
  steps: [
    {
      id: 'first', title: 'The first render', caption: 'Everything runs once. `UnitProvider` puts “celsius” into `UnitContext`. `Header`, `Dashboard` and the two `CityCard`s pass nothing about units on.',
      set: { app: rendering, provider: rendering, context: { status: 'active', value: 'celsius' }, header: rendering, dashboard: rendering, switch: { status: 'rendering', value: 'Show in °F' }, card: { status: 'rendering', value: '2 cities' }, oslo: { status: 'rendering', value: '4 °C' }, lisbon: { status: 'rendering', value: '18 °C' } },
      flow: ['app-provider', 'provide', 'show-header', 'show-dashboard', 'header-switch', 'dashboard-card', 'card-oslo', 'card-lisbon', 'read-switch', 'read-oslo', 'read-lisbon'], code: page(5, 12),
      runs: ['App', 'UnitProvider', 'Header', 'UnitSwitch', 'Dashboard', 'CityCard', 'Temperature', 'CityCard', 'Temperature'],
    },
    {
      id: 'click', title: '“Show in °F” is clicked', caption: '`UnitSwitch` calls `setUnit`, which it got from the provider through `useSetUnit`. The state that changes lives in `UnitProvider`.',
      set: { switch: { status: 'active', value: 'Show in °F' }, provider: { status: 'active' } },
      flow: ['change'], code: page(18, 22),
    },
    {
      id: 'render', title: 'Only the readers run', caption: '`UnitProvider` runs with the new unit. Its children are the same elements as before, made by `App`, which did not run. So React skips `Header`, `Dashboard` and both `CityCard`s, and runs only the components that read `UnitContext`.',
      set: { app: skipped, provider: rendering, context: { status: 'active', value: 'fahrenheit' }, header: skipped, dashboard: skipped, card: { status: 'skipped', value: '2 cities' }, switch: { status: 'rendering', value: 'Show in °C' }, oslo: { status: 'rendering', value: '39 °F' }, lisbon: { status: 'rendering', value: '64 °F' } },
      flow: ['provide', 'read-switch', 'read-oslo', 'read-lisbon'], code: units(10, 17),
      runs: ['UnitProvider', 'UnitSwitch', 'Temperature', 'Temperature'],
    },
  ],
}
