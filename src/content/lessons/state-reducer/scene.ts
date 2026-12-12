import type { Scene } from '@/engines/viz/scene-schema'

const hook = (from: number, to: number) => ({ sample: 'use-toggle.ts', lines: [from, to] as [number, number] })
const caller = (from: number, to: number) => ({ sample: 'switch.tsx', lines: [from, to] as [number, number] })
const active = { status: 'active' } as const

export const scene: Scene = {
  nodes: [
    { id: 'switch', kind: 'component', label: 'Switch', shape: 'frame', at: [1.1, 0], about: 'The caller. It uses the hook and supplies its own rule for how the state may change.' },
    { id: 'hook', kind: 'function', label: 'useToggle', shape: 'square', at: [1.1, 1], about: 'The reusable hook. It accepts any reducer and knows nothing about limits.' },
    { id: 'rule', kind: 'function', label: 'limitReducer', shape: 'circle', at: [0, 2], about: 'The caller’s rule: the switch may change twice, and after that it stays as it is.' },
    { id: 'state', kind: 'state', label: 'State', shape: 'ring', at: [2.2, 2], about: 'What the hook remembers: whether the switch is on, and how many times it was clicked.' },
    { id: 'default', kind: 'function', label: 'toggleReducer', shape: 'triangle', at: [0, 3.2], about: 'The hook’s normal behaviour. The rule calls it to find out what would usually happen.' },
  ],
  edges: [
    { id: 'use', from: 'switch', to: 'hook', kind: 'calls' },
    { id: 'click', from: 'switch', to: 'hook', kind: 'event' },
    { id: 'ask-rule', from: 'hook', to: 'rule', kind: 'calls' },
    { id: 'ask-default', from: 'rule', to: 'default', kind: 'calls' },
    { id: 'proposal', from: 'default', to: 'rule', kind: 'returns' },
    { id: 'decision', from: 'rule', to: 'state', kind: 'returns' },
  ],
  steps: [
    {
      id: 'start', title: 'The caller brings its own rule', caption: '`Switch` uses the `useToggle` hook and passes it `limitReducer`. The switch starts off, and no reducer has run yet.',
      set: { switch: { status: 'rendering' }, hook: active, state: { value: 'off, 0 clicks' } }, flow: ['use'], code: caller(9, 12), runs: ['Switch'],
    },
    {
      id: 'click', title: 'The user clicks', caption: 'The click dispatches a toggle action. React only puts it in a queue, so the state has not changed and no reducer has run.',
      set: { switch: active, hook: { status: 'active', value: 'waiting: toggle' } }, flow: ['click'], code: hook(13, 16),
    },
    {
      id: 'switch-renders', title: 'React renders Switch', caption: 'React runs `Switch` again. Inside it, `useToggle` reaches useReducer, and React finds the action waiting there.',
      set: { switch: { status: 'rendering' }, hook: { status: 'active', value: 'handling: toggle' } }, flow: ['use'], code: hook(13, 16), runs: ['Switch'],
    },
    {
      id: 'rule-asked', title: 'The rule is asked first', caption: 'React calls the caller’s `limitReducer`. The hook’s own reducer is not in charge any more.',
      set: { rule: active }, flow: ['ask-rule'], code: caller(3, 7), runs: ['limitReducer'],
    },
    {
      id: 'default-proposes', title: 'The default makes a proposal', caption: 'The rule asks `toggleReducer` what would normally happen. The answer is a proposal: turn on.',
      set: { rule: active, default: { status: 'active', value: 'proposes: on' } }, flow: ['ask-default', 'proposal'], code: hook(6, 11), runs: ['toggleReducer'],
    },
    {
      id: 'accepted', title: 'The rule accepts', caption: 'The limit is not reached, so the rule returns the proposal unchanged. The switch is on.',
      set: { hook: { value: 'toggle done' }, rule: { status: 'active', value: 'accepts' }, state: { status: 'active', value: 'on, 1 click' } }, flow: ['decision'], code: caller(4, 6),
    },
    {
      id: 'third-click', title: 'Later, a third click', caption: 'A second click turned the switch off. On the third, everything happens as before, and the default proposes on again.',
      set: { switch: { status: 'rendering' }, hook: { status: 'active', value: 'handling: toggle' }, rule: { status: 'active', value: 'deciding' }, default: { status: 'active', value: 'proposes: on' }, state: { value: 'off, 2 clicks' } },
      flow: ['use', 'ask-rule', 'ask-default', 'proposal'], code: hook(6, 11), runs: ['Switch', 'limitReducer', 'toggleReducer'],
    },
    {
      id: 'overridden', title: 'The rule overrides it', caption: 'The limit is reached, so the rule keeps the switch off. The caller changed how the hook behaves without editing the hook.',
      set: { hook: { value: 'toggle done' }, rule: { status: 'active', value: 'overrides: stay off' }, state: { status: 'active', value: 'off, 3 clicks' } }, flow: ['decision'], code: caller(5, 6),
    },
  ],
}
