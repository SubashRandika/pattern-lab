import type { Scene } from '@/engines/viz/scene-schema'

const code = (from: number, to: number) => ({ sample: 'dialogs.tsx', lines: [from, to] as [number, number] })
const rendering = { status: 'rendering' } as const

export const scene: Scene = {
  nodes: [
    { id: 'app', kind: 'component', label: 'App', shape: 'frame', at: [1.5, 0], about: 'The project page. It decides which dialog is open, and knows nothing about what is in one.' },
    { id: 'delete', kind: 'component', label: 'DeleteDialog', shape: 'circle', at: [0.4, 1.2], about: 'One kind of dialog. The warning, the text box and the rule for its button are all in here.' },
    { id: 'rename', kind: 'component', label: 'RenameDialog', shape: 'triangle', at: [2.7, 1.2], about: 'Another kind. It shares nothing with DeleteDialog except the parts below.' },
    { id: 'typed', kind: 'state', label: 'typed', shape: 'ring', at: [-0.9, 1.2], about: 'What has been typed to confirm. Only DeleteDialog needs it, so it lives there.' },
    { id: 'dialog', kind: 'component', label: 'Dialog', shape: 'square', at: [0.8, 2.5], about: 'What every dialog shares: the element, its name and the heading. It does not ask which kind it is.' },
    { id: 'actions', kind: 'component', label: 'Actions', shape: 'bar', at: [2.4, 2.5], about: 'The row of buttons. It brings Cancel, and each kind brings its own button.' },
  ],
  edges: [
    { id: 'app-delete', from: 'app', to: 'delete', kind: 'renders' },
    { id: 'app-rename', from: 'app', to: 'rename', kind: 'renders' },
    { id: 'state', from: 'typed', to: 'delete', kind: 'returns' },
    { id: 'delete-dialog', from: 'delete', to: 'dialog', kind: 'renders' },
    { id: 'delete-actions', from: 'delete', to: 'actions', kind: 'renders' },
    { id: 'rename-dialog', from: 'rename', to: 'dialog', kind: 'renders' },
    { id: 'rename-actions', from: 'rename', to: 'actions', kind: 'renders' },
  ],
  steps: [
    {
      id: 'open', title: 'App opens a dialog', caption: 'Somebody clicks “Delete…”. `App` asks for a `DeleteDialog` and gives it a name. There is no switch to set: choosing the component is choosing the kind.',
      set: { app: { status: 'rendering', value: 'open: delete' }, delete: { status: 'active' } }, flow: ['app-delete'], code: code(45, 47), runs: ['App'],
    },
    {
      id: 'kind', title: 'The kind says what is special', caption: '`DeleteDialog` writes the warning, the text box and its own button. What every dialog needs, it leaves to `Dialog` and `Actions`.',
      set: { delete: rendering, typed: { status: 'active', value: 'empty' }, dialog: { status: 'active' }, actions: { status: 'active' } }, flow: ['state', 'delete-dialog', 'delete-actions'], code: code(16, 25), runs: ['DeleteDialog'],
    },
    {
      id: 'shared', title: 'The shared parts do the rest', caption: '`Dialog` draws the heading and names the dialog, and `Actions` adds Cancel. Neither of them knows that something is about to be deleted.',
      set: { dialog: { status: 'rendering', value: 'Delete Website?' }, actions: { status: 'rendering', value: 'Cancel, Delete' } }, code: code(3, 14), runs: ['Dialog', 'Actions'],
    },
    {
      id: 'type', title: 'Typing concerns one kind', caption: '`typed` is state of `DeleteDialog`, so that is where the change starts. The parts inside it follow. `App` does not run, and no other kind has to hold a value that means nothing to it.',
      set: { app: { status: 'skipped' }, typed: { status: 'active', value: 'Website' }, delete: rendering, dialog: rendering, actions: rendering }, flow: ['state', 'delete-dialog', 'delete-actions'], code: code(17, 22), runs: ['DeleteDialog', 'Dialog', 'Actions'],
    },
    {
      id: 'other', title: 'Another kind, the same parts', caption: 'Now the user cancels, and clicks “Rename…”. `RenameDialog` has other content and another rule. `Dialog` and `Actions` are the ones from before, **without a change**.',
      set: { app: { status: 'rendering', value: 'open: rename' }, delete: { value: 'closed' }, typed: { value: 'gone' }, rename: rendering, dialog: { status: 'rendering', value: 'Rename Website' }, actions: { status: 'rendering', value: 'Cancel, Rename' } },
      flow: ['app-rename', 'rename-dialog', 'rename-actions'], code: code(27, 35), runs: ['App', 'RenameDialog', 'Dialog', 'Actions'],
    },
  ],
}
