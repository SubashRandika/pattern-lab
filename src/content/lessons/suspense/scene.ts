import type { Scene } from '@/engines/viz/scene-schema'

const code = (from: number, to: number) => ({ sample: 'walk.tsx', lines: [from, to] as [number, number] })
const rendering = { status: 'rendering' } as const
const active = { status: 'active' } as const
const skipped = { status: 'skipped' } as const

export const scene: Scene = {
  nodes: [
    { id: 'page', kind: 'component', label: 'WalkPage', shape: 'frame', at: [1.4, 0], about: 'The page. Its title is outside every boundary, so it shows at once. The click on a walk starts its three loads.' },
    { id: 'walks', kind: 'state', label: 'walks', shape: 'ring', at: [3.8, 0], about: 'The data module. It keeps one promise for each walk and part, so every render reads the same promise.' },
    { id: 'suspense', kind: 'element', label: 'Suspense', shape: 'square', at: [1.4, 1.3], about: 'The outer boundary, with `key={walk}`. While a part inside it waits, it shows `Loading` instead of all its parts.' },
    { id: 'loading', kind: 'component', label: 'Loading', shape: 'bar', at: [0, 2.6], about: 'The fallback: a line with `role="status"` that says what is loading.' },
    { id: 'route', kind: 'component', label: 'Route', shape: 'circle', at: [1.2, 2.6], about: 'Reads the route with `use`. Arrives after 0.6 seconds.' },
    { id: 'weather', kind: 'component', label: 'Weather', at: [2.4, 2.6], about: 'Reads the weather with `use`. Arrives after 0.9 seconds, and appears together with the route.' },
    { id: 'inner', kind: 'element', label: 'Suspense', at: [3.6, 2.6], about: 'The inner boundary, around the reports only. Its fallback says “Loading reports…”.' },
    { id: 'reports', kind: 'component', label: 'Reports', shape: 'triangle', at: [3.6, 3.9], about: 'Reads the walkers’ reports with `use`. They take 2 seconds, so they get a boundary of their own.' },
  ],
  edges: [
    { id: 'draw', from: 'page', to: 'suspense', kind: 'renders' },
    { id: 'start', from: 'page', to: 'walks', kind: 'calls' },
    { id: 'fallback', from: 'suspense', to: 'loading', kind: 'renders' },
    { id: 'show-route', from: 'suspense', to: 'route', kind: 'renders' },
    { id: 'show-weather', from: 'suspense', to: 'weather', kind: 'renders' },
    { id: 'show-inner', from: 'suspense', to: 'inner', kind: 'renders' },
    { id: 'show-reports', from: 'inner', to: 'reports', kind: 'renders' },
    { id: 'route-data', from: 'walks', to: 'route', kind: 'returns' },
    { id: 'weather-data', from: 'walks', to: 'weather', kind: 'returns' },
    { id: 'reports-data', from: 'walks', to: 'reports', kind: 'returns' },
  ],
  steps: [
    {
      id: 'open', title: 'The page opens', caption: '`Route` asks for its data and suspends. React shows the title and `Loading` at once.',
      set: { page: rendering, walks: { status: 'active', value: 'route on its way' }, suspense: { status: 'active', value: 'shows Loading' }, loading: rendering, route: skipped },
      flow: ['draw', 'fallback'], code: code(21, 22), runs: ['WalkPage', 'Route', 'Loading'],
    },
    {
      id: 'warm', title: 'The rest, in the background', caption: 'Then React tries the rest of the boundary, unseen. `Weather` and `Reports` ask for their data, so their loads start too.',
      set: { walks: { status: 'active', value: 'all three on their way' }, route: skipped, weather: skipped, inner: { status: 'active', value: 'would show Loading' }, reports: skipped },
      code: code(21, 27), runs: ['Route', 'Weather', 'Reports', 'Loading'],
    },
    {
      id: 'route', title: 'The route arrives', caption: 'React tries the boundary again. `Route` has its data now, but `Weather` suspends, so `Loading` stays. Nothing appears alone.',
      set: { walks: { value: 'route here' }, suspense: active, route: rendering, weather: skipped },
      flow: ['route-data'], code: code(22, 23), runs: ['Route', 'Weather'],
    },
    {
      id: 'weather', title: 'The weather arrives', caption: 'Route and weather appear together. `Reports` still waits, and the inner boundary shows “Loading reports…” in its place.',
      set: { walks: { value: 'reports still on their way' }, suspense: { status: 'active', value: 'shows its parts' }, route: rendering, weather: rendering, inner: { status: 'active', value: 'shows Loading' }, reports: skipped, loading: skipped },
      flow: ['weather-data', 'show-route', 'show-weather', 'show-inner'], code: code(24, 26), runs: ['Route', 'Weather', 'Reports', 'Loading'],
    },
    {
      id: 'reports', title: 'The reports arrive', caption: 'Only `Reports` runs, and takes the place of its loading message. Route and weather were not hidden.',
      set: { walks: { value: 'all three here' }, inner: { status: 'active', value: 'shows Reports' }, reports: rendering },
      flow: ['reports-data', 'show-reports'], code: code(25, 25), runs: ['Reports'],
    },
    {
      id: 'switch', title: 'Another walk', caption: 'The click starts Snowdon’s three loads, then changes `walk` in a transition. The new key makes a new boundary, which shows `Loading`.',
      set: { page: rendering, walks: { status: 'active', value: 'Snowdon on its way' }, suspense: { status: 'active', value: 'new: shows Loading' }, loading: rendering, route: skipped, inner: { value: 'not drawn' } },
      flow: ['start', 'draw', 'fallback'], code: code(7, 10), runs: ['WalkPage', 'Route', 'Loading'],
    },
    {
      id: 'back', title: 'Back to Ben Nevis', caption: 'Ben Nevis’s promises have arrived already, so nothing suspends. The page appears at once, without `Loading`.',
      set: { page: rendering, walks: { status: 'active', value: 'Ben Nevis here' }, suspense: { status: 'active', value: 'shows its parts' }, route: rendering, weather: rendering, inner: { status: 'active', value: 'shows Reports' }, reports: rendering },
      flow: ['draw', 'route-data', 'weather-data', 'reports-data'], code: code(21, 27), runs: ['WalkPage', 'Route', 'Weather', 'Reports'],
    },
  ],
}
