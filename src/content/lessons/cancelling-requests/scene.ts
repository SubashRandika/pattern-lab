import type { Scene } from '@/engines/viz/scene-schema'

const code = (from: number, to: number) => ({ sample: 'search.tsx', lines: [from, to] as [number, number] })
const rendering = { status: 'rendering' } as const
const active = { status: 'active' } as const

export const scene: Scene = {
  nodes: [
    { id: 'page', kind: 'component', label: 'DepartureSearch', shape: 'frame', at: [1.8, 0], about: 'The departures search. Its effect runs after each change of `query`.' },
    { id: 'query', kind: 'state', label: 'query', shape: 'ring', at: [0, 1.3], about: 'What the person has typed so far. Each letter is a new `query`, and a new run of the effect.' },
    { id: 'controller', kind: 'state', label: 'AbortController', shape: 'square', at: [1.8, 1.3], about: 'Made by the effect, one for each search. The cleanup calls `abort()` on it.' },
    { id: 'signal', kind: 'state', label: 'signal', shape: 'triangle', at: [3.4, 1.3], about: 'The controller’s signal, handed to the server. When the controller aborts, the server stops, and the promise rejects with an AbortError.' },
    { id: 'server', kind: 'function', label: 'searchFlights', shape: 'circle', at: [5, 1.3], about: 'The airport’s server. A search takes half a second, one letter almost a second.' },
    { id: 'results', kind: 'component', label: 'Results', shape: 'bar', at: [1.8, 2.6], about: 'The list of departures. It is shown once the search for the current `query` has answered.' },
  ],
  edges: [
    { id: 'keep', from: 'page', to: 'query', kind: 'returns' },
    { id: 'make', from: 'page', to: 'controller', kind: 'calls' },
    { id: 'hand', from: 'controller', to: 'signal', kind: 'returns' },
    { id: 'ask', from: 'signal', to: 'server', kind: 'props' },
    { id: 'answer', from: 'server', to: 'page', kind: 'returns' },
    { id: 'show', from: 'page', to: 'results', kind: 'renders' },
  ],
  steps: [
    {
      id: 'l', title: 'Typing “l”', caption: '`DepartureSearch` runs with the new `query`. Its effect makes an `AbortController`, and starts `searchFlights` with the controller’s `signal`.',
      set: { page: rendering, query: { status: 'active', value: 'l' }, controller: { status: 'active', value: 'for “l”' }, signal: active, server: { status: 'active', value: 'searching “l”' } },
      flow: ['keep', 'make', 'hand', 'ask'], code: code(10, 14), runs: ['DepartureSearch', 'searchFlights'],
    },
    {
      id: 'lo', title: 'Typing “lo”', caption: 'Before the new effect, the last one’s cleanup aborts its controller. The server stops “l”, and the page ignores the AbortError.',
      set: { page: rendering, query: { status: 'active', value: 'lo' }, controller: { status: 'active', value: 'for “lo”' }, signal: active, server: { status: 'active', value: 'stopped “l”, searching “lo”' } },
      flow: ['keep', 'make', 'hand', 'ask'], code: code(17, 22), runs: ['DepartureSearch', 'searchFlights'],
    },
    {
      id: 'lon', title: 'Typing “lon”', caption: 'The same again: “lo” is stopped, and only the search for “lon” is still running.',
      set: { page: rendering, query: { status: 'active', value: 'lon' }, controller: { status: 'active', value: 'for “lon”' }, signal: active, server: { status: 'active', value: 'stopped “lo”, searching “lon”' } },
      flow: ['keep', 'make', 'hand', 'ask'], code: code(22, 22), runs: ['DepartureSearch', 'searchFlights'],
    },
    {
      id: 'answer', title: 'The answer', caption: '“lon” answers. The state holds its departures, `DepartureSearch` runs, and `Results` shows them.',
      set: { page: rendering, server: { status: 'active', value: 'answered “lon”' }, results: rendering },
      flow: ['answer', 'show'], code: code(15, 15), runs: ['DepartureSearch', 'Results'],
    },
  ],
}
