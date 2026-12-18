import type { Scene } from '@/engines/viz/scene-schema'

const code = (from: number, to: number) => ({ sample: 'rename.tsx', lines: [from, to] as [number, number] })
const rendering = { status: 'rendering' } as const
const active = { status: 'active' } as const

export const scene: Scene = {
  nodes: [
    { id: 'form', kind: 'component', label: 'RenameForm', shape: 'frame', at: [1.6, 0], about: 'The form that renames a channel. Its `action` is the function that `useActionState` returns.' },
    { id: 'hook', kind: 'state', label: 'useActionState', shape: 'square', at: [1.6, 1.3], about: 'Runs `renameAction` in a transition, one call after another, and keeps what the last call returned.' },
    { id: 'action', kind: 'function', label: 'renameAction', shape: 'circle', at: [3.4, 1.3], about: 'Receives the last state and the form’s data, asks the server, and returns the next state: a new name, or the server’s answer and what was typed.' },
    { id: 'server', kind: 'function', label: 'renameChannel', shape: 'bar', at: [5, 1.3], about: 'The chat server. Longer names take longer, so two quick renames could cross.' },
    { id: 'state', kind: 'state', label: 'state', shape: 'ring', at: [0.6, 2.6], about: 'The name, the server’s last answer, and what was typed when the name was taken.' },
    { id: 'pending', kind: 'state', label: 'isPending', shape: 'triangle', at: [2.6, 2.6], about: 'True from the first call until the last one has finished. The form says “Saving…” meanwhile.' },
  ],
  edges: [
    { id: 'submit', from: 'form', to: 'hook', kind: 'event' },
    { id: 'run', from: 'hook', to: 'action', kind: 'calls' },
    { id: 'ask', from: 'action', to: 'server', kind: 'calls' },
    { id: 'answer', from: 'server', to: 'action', kind: 'returns' },
    { id: 'next', from: 'action', to: 'hook', kind: 'returns' },
    { id: 'keep', from: 'hook', to: 'state', kind: 'returns' },
    { id: 'busy', from: 'hook', to: 'pending', kind: 'returns' },
  ],
  steps: [
    {
      id: 'submit', title: 'Rename to design-team', caption: 'The form hands its data to `useActionState`, which runs `renameAction` in a transition. `isPending` becomes true, and `RenameForm` runs to say “Saving…”.',
      set: { form: rendering, hook: active, action: active, server: { status: 'active', value: 'design-team: 1.1 s' }, state: { value: 'general' }, pending: { status: 'active', value: 'true' } },
      flow: ['submit', 'run', 'ask', 'busy'], code: code(6, 8), runs: ['renameChannel', 'RenameForm', 'RenameForm'],
    },
    {
      id: 'queue', title: 'Rename to design, quickly', caption: 'A second rename, before the first answer. `useActionState` queues it: `renameAction` does not run yet, so the answers cannot cross.',
      set: { form: rendering, hook: { status: 'active', value: 'queue: design' }, pending: { status: 'active', value: 'true' } },
      flow: ['submit'], code: code(14, 14), runs: ['RenameForm', 'RenameForm'],
    },
    {
      id: 'first', title: 'The first answer', caption: '“design-team” is renamed. The queued call starts, with that state as its `previous`. The heading still says #general: React shows the result once the queue is done.',
      set: { form: rendering, hook: { status: 'active', value: 'queue empty' }, action: active, server: { status: 'active', value: 'design: 0.6 s' }, pending: { status: 'active', value: 'true' } },
      flow: ['answer', 'next', 'run', 'ask'], code: code(9, 10), runs: ['renameChannel', 'RenameForm'],
    },
    {
      id: 'second', title: 'The last answer', caption: '“design” is renamed. The state is the last call’s answer, `isPending` is false, and the heading changes once, to #design.',
      set: { form: rendering, hook: active, state: { status: 'active', value: 'design' }, pending: { status: 'active', value: 'false' } },
      flow: ['answer', 'next', 'keep', 'busy'], code: code(18, 21), runs: ['RenameForm'],
    },
    {
      id: 'taken', title: 'A name that is taken', caption: 'The server answers that #random is taken. `renameAction` returns the answer and what was typed. The form shows the answer, and the field keeps “random”.',
      set: { form: rendering, hook: active, action: active, server: { status: 'active', value: 'random is taken' }, state: { status: 'active', value: 'design, random is taken' }, pending: { value: 'false' } },
      flow: ['submit', 'run', 'ask', 'answer', 'next', 'keep'], code: code(19, 22), runs: ['renameChannel', 'RenameForm', 'RenameForm', 'RenameForm'],
    },
  ],
}
