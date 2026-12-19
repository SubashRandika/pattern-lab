import type { Scene } from '@/engines/viz/scene-schema'

const page = (from: number, to: number) => ({ sample: 'station-page.tsx', lines: [from, to] as [number, number] })
const rendering = { status: 'rendering' } as const
const active = { status: 'active' } as const

export const scene: Scene = {
  nodes: [
    { id: 'page', kind: 'component', label: 'StationPage', shape: 'frame', at: [2, 0], about: 'The page of one station. It keeps the `snapshot` promise in state, and makes a new one for Try again.' },
    { id: 'retries', kind: 'function', label: 'withRetries', shape: 'square', at: [0.4, 1.3], about: 'Asks again after a failure that can pass, such as a 503, waiting 1 second, then 2. After 3 tries, or a failure that cannot pass, it gives up.' },
    { id: 'server', kind: 'function', label: 'fetchStation', shape: 'bar', at: [0.4, 2.6], about: 'The bike server. Each request takes 0.3 seconds, and a busy server answers 503.' },
    { id: 'snapshot', kind: 'state', label: 'snapshot', shape: 'ring', at: [3.6, 0], about: 'A promise of the numbers, with the time they were loaded, and the time a refresh failed.' },
    { id: 'boundary', kind: 'component', label: 'Boundary', shape: 'triangle', at: [2, 1.3], about: 'An error boundary. When the first load fails, it shows what failed, with a Try again button.' },
    { id: 'numbers', kind: 'component', label: 'StationNumbers', shape: 'circle', at: [3.6, 1.3], about: 'Reads the `snapshot` with `use`, and shows the bikes and docks, and when they were updated. 30 seconds after they appear, it starts a refresh.' },
    { id: 'refresh', kind: 'function', label: 'refreshStation', at: [2, 2.6], about: 'One try. If it fails, it gives the last numbers again, with the time of the failure, instead of throwing.' },
  ],
  edges: [
    { id: 'load', from: 'page', to: 'retries', kind: 'calls' },
    { id: 'ask', from: 'retries', to: 'server', kind: 'calls' },
    { id: 'answer', from: 'server', to: 'retries', kind: 'returns' },
    { id: 'keep', from: 'retries', to: 'snapshot', kind: 'returns' },
    { id: 'show', from: 'page', to: 'boundary', kind: 'renders' },
    { id: 'inside', from: 'boundary', to: 'numbers', kind: 'renders' },
    { id: 'read', from: 'snapshot', to: 'numbers', kind: 'props' },
    { id: 'timer', from: 'numbers', to: 'refresh', kind: 'calls' },
    { id: 'again', from: 'refresh', to: 'server', kind: 'calls' },
    { id: 'last', from: 'refresh', to: 'snapshot', kind: 'returns' },
  ],
  steps: [
    {
      id: 'load', title: 'The page opens', caption: '`StationPage` starts the load and keeps the promise. `StationNumbers` reads it with `use` and suspends: “Loading the station…”.',
      set: { page: rendering, retries: { status: 'active', value: 'try 1' }, server: active, snapshot: { value: 'waiting' }, boundary: rendering, numbers: { status: 'rendering', value: 'suspended' } },
      flow: ['load', 'ask', 'show', 'inside'], code: page(36, 36), runs: ['StationPage', 'fetchStation', 'Boundary', 'StationNumbers', 'StationNumbers'],
    },
    {
      id: 'busy', title: 'Busy: wait 1 second', caption: 'The server answers 503, which can pass. `withRetries` waits 1 second, then asks again. The page goes on saying “Loading the station…”.',
      set: { retries: { status: 'active', value: 'try 2, after 1 s' }, server: { status: 'active', value: '503' } },
      flow: ['answer', 'ask'], code: { sample: 'retry.ts', lines: [13, 15] }, runs: ['fetchStation'],
    },
    {
      id: 'busy-again', title: 'Busy again: wait 2 seconds', caption: 'Another 503. This time `withRetries` waits twice as long, 2 seconds, so that a busy server gets time to recover.',
      set: { retries: { status: 'active', value: 'try 3, after 2 s' }, server: { status: 'active', value: '503' } },
      flow: ['answer', 'ask'], code: { sample: 'retry.ts', lines: [13, 15] }, runs: ['fetchStation'],
    },
    {
      id: 'loaded', title: 'Loaded', caption: 'The third try works. The promise settles, and only `StationNumbers` renders: 6 bikes, 9 free docks, updated now.',
      set: { retries: { value: 'done' }, server: { status: 'active', value: '6 bikes' }, snapshot: { status: 'active', value: '6 bikes, updated' }, numbers: { status: 'rendering', value: '6 bikes' } },
      flow: ['answer', 'keep', 'read'], code: { sample: 'retry.ts', lines: [11, 12] }, runs: ['StationNumbers'],
    },
    {
      id: 'refresh', title: 'A refresh', caption: '30 seconds after the numbers appeared, `StationNumbers` starts `refreshStation` in a transition. React keeps the numbers on screen meanwhile.',
      set: { page: rendering, server: { status: 'active', value: 'busy' }, refresh: { status: 'active', value: 'one try' }, boundary: rendering, numbers: { status: 'rendering', value: '6 bikes, kept' } },
      flow: ['timer', 'again', 'show', 'inside'], code: page(10, 14), runs: ['fetchStation', 'StationPage', 'Boundary', 'StationNumbers'],
    },
    {
      id: 'kept', title: 'The refresh fails', caption: 'Another 503. `refreshStation` gives the last numbers again, with the time of the failure. The page says “Could not update”, and keeps them.',
      set: { page: rendering, server: { status: 'active', value: '503' }, refresh: active, snapshot: { status: 'active', value: '6 bikes, failed later' }, boundary: rendering, numbers: { status: 'rendering', value: 'could not update' } },
      flow: ['last', 'read'], code: { sample: 'station.ts', lines: [23, 25] }, runs: ['StationPage', 'Boundary', 'StationNumbers'],
    },
  ],
}
