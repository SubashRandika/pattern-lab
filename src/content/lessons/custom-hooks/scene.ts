import type { Scene } from '@/engines/viz/scene-schema'

const code = (from: number, to: number) => ({ sample: 'use-flash.tsx', lines: [from, to] as [number, number] })
const skipped = { status: 'skipped' } as const

export const scene: Scene = {
  nodes: [
    { id: 'app', kind: 'component', label: 'App', shape: 'frame', at: [1.5, 0], about: 'Your page. It shows two buttons, and knows nothing about the hook inside them.' },
    { id: 'save', kind: 'component', label: 'SaveButton', shape: 'circle', at: [0, 1], about: 'Calls useFlash, and decides what its button says.' },
    { id: 'copy', kind: 'component', label: 'CopyButton', shape: 'triangle', at: [3, 1], about: 'Calls the same hook, and shows something else with it.' },
    { id: 'hook', kind: 'function', label: 'useFlash', shape: 'square', at: [1.5, 1.6], about: 'The shared logic. It is a function, so it has no place on the page and keeps nothing between calls. React keeps the state for the component that called it.' },
    { id: 'save-times', kind: 'state', label: 'times', shape: 'ring', at: [0, 2.6], about: 'State that belongs to SaveButton. The hook asked for it, on behalf of SaveButton.' },
    { id: 'copy-times', kind: 'state', label: 'times', shape: 'ring', at: [3, 2.6], about: 'State that belongs to CopyButton. It has the same name as the other one, and nothing else in common.' },
  ],
  edges: [
    { id: 'app-save', from: 'app', to: 'save', kind: 'renders' },
    { id: 'app-copy', from: 'app', to: 'copy', kind: 'renders' },
    { id: 'save-hook', from: 'save', to: 'hook', kind: 'calls' },
    { id: 'copy-hook', from: 'copy', to: 'hook', kind: 'calls' },
    { id: 'click', from: 'save', to: 'save-times', kind: 'event' },
    { id: 'copy-state', from: 'copy', to: 'copy-times', kind: 'event' },
  ],
  steps: [
    {
      id: 'first', title: 'Both buttons call the hook', caption: '`App` shows two buttons. While each one renders, it calls `useFlash`, as it would call any function.',
      set: { app: { status: 'rendering' }, save: { status: 'rendering', value: 'says Save' }, copy: { status: 'rendering', value: 'says Copy link' }, hook: { status: 'active', value: 'called twice' } },
      flow: ['app-save', 'app-copy', 'save-hook', 'copy-hook'], code: code(13, 25), runs: ['App', 'SaveButton', 'CopyButton'],
    },
    {
      id: 'own-state', title: 'Each call has its own state', caption: 'There is one `useFlash`, and it was called twice. So there are two `times`, one for each button. **The logic is shared. The state is not.**',
      set: { hook: { value: '' }, 'save-times': { status: 'active', value: '0' }, 'copy-times': { status: 'active', value: '0' } }, code: code(4, 4),
    },
    {
      id: 'click', title: 'The user clicks Save', caption: '`flash` adds one to the `times` of `SaveButton`, so React runs `SaveButton` again, which calls the hook again. `CopyButton` is not involved.',
      set: { app: skipped, copy: skipped, save: { status: 'rendering', value: 'says Saved' }, hook: { status: 'active' }, 'save-times': { status: 'active', value: '1' } },
      flow: ['click', 'save-hook'], code: code(10, 16), runs: ['SaveButton'],
    },
    {
      id: 'again', title: 'Another click, one second later', caption: '`times` is now 2. Before the effect starts a new timer, React calls its cleanup, which stops the old one. The message stays for two full seconds more.',
      set: { app: skipped, copy: skipped, save: { status: 'rendering' }, hook: { status: 'active' }, 'save-times': { status: 'active', value: '2' } },
      flow: ['click', 'save-hook'], code: code(5, 9), runs: ['SaveButton'],
    },
    {
      id: 'done', title: 'Two seconds later', caption: 'The timer sets `times` back to 0, and `SaveButton` runs once more. None of this is in `SaveButton` itself. It only knows `on` and `flash`.',
      set: { app: skipped, copy: skipped, save: { status: 'rendering', value: 'says Save' }, hook: { status: 'active' }, 'save-times': { status: 'active', value: '0' } },
      flow: ['save-hook'], code: code(7, 7), runs: ['SaveButton'],
    },
  ],
}
