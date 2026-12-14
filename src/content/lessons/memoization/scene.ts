import type { Scene } from '@/engines/viz/scene-schema'

const code = (from: number, to: number) => ({ sample: 'inbox.tsx', lines: [from, to] as [number, number] })
const rendering = { status: 'rendering' } as const
const skipped = { status: 'skipped' } as const

export const scene: Scene = {
  nodes: [
    { id: 'select', kind: 'function', label: 'select', shape: 'triangle', at: [0, 0], about: 'Made once by `useCallback`, with no dependencies. It changes state with updater functions, so it always works on the latest messages.' },
    { id: 'inbox', kind: 'component', label: 'Inbox', shape: 'square', at: [1.5, 0], about: 'Owns the messages and `selectedId`. Each change runs it, and it gives every row its props again.' },
    { id: 'selected', kind: 'state', label: 'selectedId', shape: 'ring', at: [3.1, 0], about: 'The message on show. Each row is told whether it is the one.' },
    { id: 'ada', kind: 'component', label: 'MessageRow', shape: 'circle', at: [0, 1.4], about: 'Ada’s row, wrapped in `memo`. Before it runs, React compares each of its props with the last ones.' },
    { id: 'grace', kind: 'component', label: 'MessageRow', shape: 'circle', at: [1.5, 1.4], about: 'Grace’s row, wrapped in `memo`.' },
    { id: 'alan', kind: 'component', label: 'MessageRow', shape: 'circle', at: [3, 1.4], about: 'Alan’s row, wrapped in `memo`. His message has been read.' },
    { id: 'pane', kind: 'component', label: 'ReadingPane', shape: 'bar', at: [1.5, 2.8], about: 'Shows the selected message. It has no `memo`, so it runs whenever `Inbox` runs. It is quick, and that is fine.' },
  ],
  edges: [
    { id: 'state', from: 'selected', to: 'inbox', kind: 'returns' },
    { id: 'to-ada', from: 'inbox', to: 'ada', kind: 'renders' },
    { id: 'to-grace', from: 'inbox', to: 'grace', kind: 'renders' },
    { id: 'to-alan', from: 'inbox', to: 'alan', kind: 'renders' },
    { id: 'to-pane', from: 'inbox', to: 'pane', kind: 'renders' },
    { id: 'grace-picks', from: 'grace', to: 'select', kind: 'event' },
    { id: 'alan-picks', from: 'alan', to: 'select', kind: 'event' },
    { id: 'sets', from: 'select', to: 'selected', kind: 'calls' },
  ],
  steps: [
    {
      id: 'first', title: 'The first render', caption: '`Inbox` runs, then a `MessageRow` for each message, then the `ReadingPane`. `memo` has nothing to compare yet, so every row runs: three here, 1,000 in the inbox.',
      set: { inbox: rendering, ada: { status: 'rendering', value: 'new' }, grace: { status: 'rendering', value: 'new' }, alan: { status: 'rendering', value: 'read' }, pane: { status: 'rendering', value: 'Choose a message.' }, selected: { value: 'null' } },
      flow: ['state', 'to-ada', 'to-grace', 'to-alan', 'to-pane'], code: code(29, 51),
      runs: ['Inbox', 'MessageRow', 'MessageRow', 'MessageRow', 'ReadingPane'],
    },
    {
      id: 'grace', title: 'Select Grace’s message', caption: 'Her row calls `select`, which sets `selectedId` and marks her message as read: a new object for her, the same objects for the others. `Inbox` runs, and `memo` compares each row’s props. Ada’s and Alan’s are all the same, so they are skipped. Grace’s row runs.',
      set: { select: { status: 'active' }, selected: { status: 'active', value: '1002' }, inbox: rendering, ada: skipped, grace: { status: 'rendering', value: 'read, selected' }, alan: skipped, pane: { status: 'rendering', value: 'Slides for Monday' } },
      flow: ['grace-picks', 'sets', 'state', 'to-grace', 'to-pane'], code: code(33, 36), runs: ['Inbox', 'MessageRow', 'ReadingPane'],
    },
    {
      id: 'alan', title: 'Select Alan’s message', caption: 'Two rows changed: Grace’s `selected` is now `false`, and Alan’s is `true`. His message was read already, so it is the same object. Two rows run, and Ada’s is skipped. `select` is the same function as before, so it never makes a row run.',
      set: { select: { status: 'active' }, selected: { status: 'active', value: '1003' }, inbox: rendering, ada: skipped, grace: { status: 'rendering', value: 'read' }, alan: { status: 'rendering', value: 'read, selected' }, pane: { status: 'rendering', value: 'Chess club' } },
      flow: ['alan-picks', 'sets', 'state', 'to-grace', 'to-alan', 'to-pane'], code: code(42, 45), runs: ['Inbox', 'MessageRow', 'MessageRow', 'ReadingPane'],
    },
    {
      id: 'archive', title: 'Archive Ada’s message', caption: '`archive` filters the latest messages, with an updater function. Ada’s row leaves the page. Grace and Alan get the same props as before, so no row runs at all.',
      set: { inbox: rendering, ada: { status: 'skipped', value: 'archived' }, grace: skipped, alan: { status: 'skipped', value: 'read, selected' }, pane: rendering },
      flow: ['state', 'to-pane'], code: code(37, 37), runs: ['Inbox', 'ReadingPane'],
    },
  ],
}
