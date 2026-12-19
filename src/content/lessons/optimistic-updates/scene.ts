import type { Scene } from '@/engines/viz/scene-schema'

const code = (from: number, to: number) => ({ sample: 'chores.tsx', lines: [from, to] as [number, number] })
const rendering = { status: 'rendering' } as const
const active = { status: 'active' } as const

export const scene: Scene = {
  nodes: [
    { id: 'list', kind: 'component', label: 'ChoreList', shape: 'frame', at: [2, 0], about: 'The chores of the flat, with a checkbox for each. It shows `shown`, never `chores` directly.' },
    { id: 'action', kind: 'function', label: 'tick', shape: 'circle', at: [0.4, 1.3], about: 'The action: it adds a change, asks the server, and puts the server’s answer in `chores`, or sets a message.' },
    { id: 'server', kind: 'function', label: 'tickChore', shape: 'bar', at: [0.4, 2.6], about: 'The server. It answers after 0.8 seconds, and refuses to tick a chore that is someone else’s.' },
    { id: 'hook', kind: 'state', label: 'useOptimistic', shape: 'square', at: [2, 1.3], about: 'Keeps the changes of the actions that are running, and applies them to `chores`. When the actions end, it drops them.' },
    { id: 'reducer', kind: 'function', label: 'withChange', at: [2, 2.6], about: 'Applies one change to a list of chores, and marks the chore “Saving…”. React runs it again whenever `chores` changes.' },
    { id: 'chores', kind: 'state', label: 'chores', shape: 'ring', at: [3.6, 1.3], about: 'The real state: what the server has agreed to, and what flatmates have added.' },
    { id: 'shown', kind: 'state', label: 'shown', shape: 'triangle', at: [3.6, 2.6], about: 'What the page shows: `chores`, with the changes that are not saved yet.' },
    { id: 'kofi', kind: 'function', label: 'Kofi’s phone', at: [5.2, 1.3], about: 'A flatmate adds a chore on his phone. The server tells the page, which puts it in `chores`.' },
  ],
  edges: [
    { id: 'click', from: 'list', to: 'action', kind: 'event' },
    { id: 'change', from: 'action', to: 'hook', kind: 'calls' },
    { id: 'ask', from: 'action', to: 'server', kind: 'calls' },
    { id: 'answer', from: 'server', to: 'action', kind: 'returns' },
    { id: 'keep', from: 'action', to: 'chores', kind: 'calls' },
    { id: 'base', from: 'chores', to: 'hook', kind: 'props' },
    { id: 'apply', from: 'hook', to: 'reducer', kind: 'calls' },
    { id: 'show', from: 'hook', to: 'shown', kind: 'returns' },
    { id: 'push', from: 'kofi', to: 'chores', kind: 'event' },
  ],
  steps: [
    {
      id: 'tick', title: 'A tick, at once', caption: 'The click starts `tick` in a transition. It adds a change and asks `tickChore`. `withChange` applies it: `shown` has the bins ticked, “Saving…”.',
      set: { list: rendering, action: active, server: { status: 'active', value: 'bins: 0.8 s' }, hook: { status: 'active', value: '1 change' }, reducer: active, chores: { value: 'bins not done' }, shown: { status: 'active', value: 'bins done, saving' } },
      flow: ['click', 'change', 'ask', 'apply', 'show'], code: code(20, 24), runs: ['tickChore', 'ChoreList', 'withChange', 'ChoreList'],
    },
    {
      id: 'saved', title: 'The server agrees', caption: '`tick` puts the server’s chore in `chores`, and the action ends. `useOptimistic` drops the change: `shown` is `chores` again, ticked and saved.',
      set: { list: rendering, action: active, server: { value: 'bins: done' }, hook: { status: 'active', value: 'no changes' }, chores: { status: 'active', value: 'bins done' }, shown: { status: 'active', value: 'bins done' } },
      flow: ['answer', 'keep', 'base', 'show'], code: code(13, 17), runs: ['ChoreList'],
    },
    {
      id: 'refuse', title: 'A tick that will be refused', caption: 'The bathroom is Sam’s chore, but the page cannot know that. It shows the tick at once, as before.',
      set: { list: rendering, action: active, server: { status: 'active', value: 'bathroom: 0.8 s' }, hook: { status: 'active', value: '1 change' }, reducer: active, shown: { status: 'active', value: 'bathroom done, saving' } },
      flow: ['click', 'change', 'ask', 'apply', 'show'], code: code(20, 24), runs: ['tickChore', 'ChoreList', 'withChange', 'ChoreList'],
    },
    {
      id: 'kettle', title: 'A flatmate’s chore', caption: 'Kofi’s chore arrives in `chores`. React runs `withChange` again on the new list: the kettle appears, and the bathroom stays ticked.',
      set: { list: rendering, kofi: active, chores: { status: 'active', value: '+ kettle' }, hook: { status: 'active', value: '1 change' }, reducer: active, shown: { status: 'active', value: 'bathroom saving, + kettle' } },
      flow: ['push', 'base', 'apply', 'show'], code: code(11, 11), runs: ['ChoreList', 'withChange', 'ChoreList'],
    },
    {
      id: 'refused', title: 'The server says no', caption: '`tick` sets the message and leaves `chores` alone. The action ends, and `shown` is `chores` again: the tick goes back, the kettle stays.',
      set: { list: rendering, action: active, server: { value: 'bathroom: Sam’s turn' }, hook: { status: 'active', value: 'no changes' }, shown: { status: 'active', value: 'bathroom not done, + kettle' } },
      flow: ['answer', 'base', 'show'], code: code(16, 16), runs: ['ChoreList'],
    },
  ],
}
