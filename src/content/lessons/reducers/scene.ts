import type { Scene } from '@/engines/viz/scene-schema'

const player = (from: number, to: number) => ({ sample: 'player.tsx', lines: [from, to] as [number, number] })
const reducer = (from: number, to: number) => ({ sample: 'reducer.ts', lines: [from, to] as [number, number] })
const rendering = { status: 'rendering' } as const
const active = { status: 'active' } as const

export const scene: Scene = {
  nodes: [
    { id: 'queue', kind: 'component', label: 'Queue', shape: 'bar', at: [0, 0], about: 'Shows the songs. It gets the state as props, and dispatch to report what the user did.' },
    { id: 'player', kind: 'component', label: 'Player', shape: 'square', at: [1.4, 0], about: 'Calls useReducer, and gets the state and dispatch back. Its handlers only say what happened.' },
    { id: 'dispatch', kind: 'function', label: 'dispatch', at: [2.9, 0], about: 'Comes from React. It takes an action, puts it in a queue and returns. It does not change the state itself.' },
    { id: 'state', kind: 'state', label: 'state', shape: 'ring', at: [0, 1.2], about: 'The queue, the current song, and whether it plays. All three change in one step, so they always agree.' },
    { id: 'reducer', kind: 'function', label: 'playerReducer', shape: 'circle', at: [1.4, 1.2], about: 'Every rule of the player, in one function. It takes the state and an action, and returns the next state.' },
    { id: 'action', kind: 'state', label: 'action', shape: 'triangle', at: [2.9, 1.2], about: 'A small object that says what happened, such as { type: "skipped" }.' },
  ],
  edges: [
    { id: 'draw', from: 'player', to: 'queue', kind: 'renders' },
    { id: 'send', from: 'player', to: 'dispatch', kind: 'event' },
    { id: 'choose', from: 'queue', to: 'dispatch', kind: 'event' },
    { id: 'line-up', from: 'dispatch', to: 'action', kind: 'event' },
    { id: 'run', from: 'player', to: 'reducer', kind: 'calls' },
    { id: 'take', from: 'action', to: 'reducer', kind: 'props' },
    { id: 'give', from: 'reducer', to: 'state', kind: 'returns' },
    { id: 'read', from: 'state', to: 'player', kind: 'returns' },
  ],
  steps: [
    {
      id: 'first', title: 'The first render', caption: '`Player` runs. There is no state yet, so React calls `createPlayer` with the songs, once. Then `Queue` runs. The reducer does not run: nothing has happened yet.',
      set: { player: rendering, state: { status: 'active', value: 'Rain on Glass, paused' }, queue: { status: 'rendering', value: '3 songs' } },
      flow: ['read', 'draw'], code: player(6, 8), runs: ['Player', 'createPlayer', 'Queue'],
    },
    {
      id: 'click', title: 'Next is clicked', caption: 'The handler calls `dispatch` with `{ type: "skipped" }`, and that is all. `dispatch` puts the action in a queue and returns. The reducer has not run, and `state` still says Rain on Glass.',
      set: { player: active, dispatch: active, action: { status: 'active', value: 'skipped' } },
      flow: ['send', 'line-up'], code: player(14, 14),
    },
    {
      id: 'render', title: 'The reducer runs inside the render', caption: '`Player` runs again. At `useReducer`, React calls `playerReducer` with the old state and the action, and gives `Player` what it returns. Then `Queue` runs.',
      set: { player: rendering, reducer: active, action: active, state: { status: 'active', value: 'Slow Rivers, paused' }, queue: { status: 'rendering', value: '3 songs' } },
      flow: ['run', 'take', 'give', 'read', 'draw'], code: reducer(22, 25), runs: ['Player', 'playerReducer', 'Queue'],
    },
    {
      id: 'choose', title: 'Slow Rivers is clicked', caption: '`Queue` dispatches `{ type: "chosen" }`. The song is paused, so the reducer returns a new state in which it plays. Everything runs as before.',
      set: { queue: { status: 'rendering', value: '3 songs' }, player: rendering, reducer: active, action: { status: 'active', value: 'chosen' }, state: { status: 'active', value: 'Slow Rivers, playing' } },
      flow: ['choose', 'line-up', 'run', 'take', 'give', 'read', 'draw'], code: reducer(30, 32), runs: ['Player', 'playerReducer', 'Queue'],
    },
    {
      id: 'same', title: 'And clicked again', caption: 'Now the song is playing, and the reducer returns `state` itself. React has already called `Player`. It sees that nothing changed, throws that result away, and skips `Queue`. The screen stays as it is.',
      set: { player: rendering, reducer: active, action: { status: 'active', value: 'chosen' }, state: { status: 'active', value: 'Slow Rivers, playing' }, queue: { status: 'skipped' } },
      flow: ['choose', 'line-up', 'run', 'take', 'give'], code: reducer(31, 31), runs: ['Player', 'playerReducer'],
    },
  ],
}
