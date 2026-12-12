import type { Scene } from '@/engines/viz/scene-schema'

const code = (from: number, to: number) => ({ sample: 'score.tsx', lines: [from, to] as [number, number] })
const rendering = { status: 'rendering' } as const

export const scene: Scene = {
  nodes: [
    { id: 'app', kind: 'component', label: 'App', shape: 'frame', at: [1.3, 0], about: 'Your page. It decides which match is shown, and whether the score is on the page at all.' },
    { id: 'score', kind: 'component', label: 'Score', shape: 'square', at: [1.3, 1.1], about: 'Shows the match. Its effect keeps a connection to that match while it is on the page.' },
    { id: 'goals', kind: 'state', label: 'goals', shape: 'ring', at: [2.9, 1.1], about: 'State of Score. The connection changes it at every goal.' },
    { id: 'connect', kind: 'function', label: 'connect', shape: 'circle', at: [0.3, 2.4], about: 'Starts a connection to a match. This is the world outside React.' },
    { id: 'stop', kind: 'function', label: 'stop', shape: 'triangle', at: [2.3, 2.4], about: 'The cleanup. The effect returns it, and React decides when to call it.' },
  ],
  edges: [
    { id: 'match', from: 'app', to: 'score', kind: 'props' },
    { id: 'start', from: 'score', to: 'connect', kind: 'calls' },
    { id: 'clean', from: 'score', to: 'stop', kind: 'calls' },
    { id: 'goal', from: 'connect', to: 'goals', kind: 'event' },
    { id: 'read', from: 'goals', to: 'score', kind: 'returns' },
  ],
  steps: [
    {
      id: 'render', title: 'First, React renders', caption: '`App` and `Score` run, and the page appears. The effect has been noted, and has **not run yet**. There is no connection.',
      set: { app: { status: 'rendering', value: 'match: Final' }, score: { status: 'rendering', value: 'Final' }, goals: { value: '0' }, connect: { value: 'nothing open' } }, flow: ['match'], code: code(13, 22), runs: ['App', 'Score'],
    },
    {
      id: 'start', title: 'Then the effect starts', caption: 'The page is there, so React runs the effect. It calls `connect` for the final, and returns `stop`. React keeps that function for later.',
      set: { score: { status: 'active' }, connect: { status: 'active', value: 'open: Final' }, stop: { status: 'active', value: 'kept for later' } }, flow: ['start'], code: code(16, 18),
    },
    {
      id: 'goal', title: 'A goal', caption: 'The connection changes `goals`, and `Score` runs again. The effect does not. It depends on the match, and **the match is the same**.',
      set: { app: { status: 'skipped' }, score: rendering, goals: { status: 'active', value: '1' } }, flow: ['goal', 'read'], code: code(19, 19), runs: ['Score'],
    },
    {
      id: 'other', title: 'Another match', caption: 'The user changes the match. React renders with the new one first. At this moment, the old connection is still open.',
      set: { app: { status: 'rendering', value: 'match: Semi-final' }, score: { status: 'rendering', value: 'Semi-final' } }, flow: ['match'], code: code(24, 31), runs: ['App', 'Score'],
    },
    {
      id: 'switch', title: 'Stop the old one, start the new one', caption: 'The match is different, so the effect has to run again. But first React calls `stop`, which still belongs to **the final**. Then `connect` opens the semi-final.',
      set: { score: { status: 'active' }, stop: { status: 'active', value: 'ended: Final' }, connect: { status: 'active', value: 'open: Semi-final' } }, flow: ['clean', 'start'], code: code(16, 19),
    },
    {
      id: 'close', title: 'The score leaves the page', caption: 'The user closes it. `App` runs without `Score`, and React calls `stop` one last time. **Nothing stays behind.**',
      set: { app: rendering, score: { value: 'gone' }, goals: { value: 'gone' }, stop: { status: 'active', value: 'ended: Semi-final' }, connect: { value: 'nothing open' } }, flow: ['clean'], code: code(31, 31), runs: ['App'],
    },
  ],
}
