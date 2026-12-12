import type { Scene } from '@/engines/viz/scene-schema'

const code = (from: number, to: number) => ({ sample: 'tabs.tsx', lines: [from, to] as [number, number] })
const rendering = { status: 'rendering' } as const
const skipped = { status: 'skipped' } as const

export const scene: Scene = {
  nodes: [
    { id: 'app', kind: 'component', label: 'App', shape: 'frame', at: [2.3, 0], about: 'Your code. It arranges the tabs and panels and holds no tab state of its own.' },
    { id: 'tabs', kind: 'component', label: 'Tabs', shape: 'square', at: [2.3, 1], about: 'The parent. It holds the selected tab in state and shares it through context.' },
    { id: 'context', kind: 'context', label: 'TabsContext', shape: 'ring', at: [1.5, 2.1], about: 'Carries the selected tab, and the function that changes it, to any component inside Tabs.' },
    { id: 'list', kind: 'component', label: 'TabList', shape: 'bar', at: [0.45, 2], about: 'Layout only. It does not read the context, so a tab change does not concern it.' },
    { id: 'tab-preview', kind: 'component', label: 'Tab', shape: 'circle', at: [0, 3.35], about: 'The Preview tab. It reads the context to know whether it is selected.' },
    { id: 'tab-code', kind: 'component', label: 'Tab', shape: 'circle', at: [0.95, 3.35], about: 'The Code tab. Clicking it calls select, which it got from the context.' },
    { id: 'panel-preview', kind: 'component', label: 'Panel', shape: 'triangle', at: [2.2, 3.35], about: 'The Preview panel. It shows its content only while Preview is selected.' },
    { id: 'panel-code', kind: 'component', label: 'Panel', shape: 'triangle', at: [3.55, 3.35], about: 'The Code panel. It shows its content only while Code is selected.' },
  ],
  edges: [
    { id: 'app-tabs', from: 'app', to: 'tabs', kind: 'renders' },
    { id: 'tabs-list', from: 'tabs', to: 'list', kind: 'renders' },
    { id: 'list-preview', from: 'list', to: 'tab-preview', kind: 'renders' },
    { id: 'list-code', from: 'list', to: 'tab-code', kind: 'renders' },
    { id: 'tabs-panel-preview', from: 'tabs', to: 'panel-preview', kind: 'renders' },
    { id: 'tabs-panel-code', from: 'tabs', to: 'panel-code', kind: 'renders' },
    { id: 'provide', from: 'tabs', to: 'context', kind: 'context' },
    { id: 'read-tab-preview', from: 'context', to: 'tab-preview', kind: 'context' },
    { id: 'read-tab-code', from: 'context', to: 'tab-code', kind: 'context' },
    { id: 'read-panel-preview', from: 'context', to: 'panel-preview', kind: 'context' },
    { id: 'read-panel-code', from: 'context', to: 'panel-code', kind: 'context' },
    { id: 'call-select', from: 'tab-code', to: 'context', kind: 'event' },
    { id: 'set-state', from: 'context', to: 'tabs', kind: 'event' },
  ],
  steps: [
    {
      id: 'first-render', title: 'First render', caption: 'React starts at `App` and works down the tree, running every component once. Preview is the selected tab.',
      set: {
        app: rendering, list: rendering, tabs: { status: 'rendering', value: 'selected: preview' },
        'tab-preview': { status: 'rendering', value: 'Preview, selected' }, 'tab-code': { status: 'rendering', value: 'Code' },
        'panel-preview': { status: 'rendering', value: 'Preview, shown' }, 'panel-code': { status: 'rendering', value: 'Code, empty' },
      },
      flow: ['app-tabs', 'tabs-list', 'list-preview', 'list-code', 'tabs-panel-preview', 'tabs-panel-code'],
      code: code(31, 42), runs: ['App', 'Tabs', 'TabList', 'Tab', 'Tab', 'Panel', 'Panel'],
    },
    {
      id: 'share', title: 'Tabs shares its state', caption: '`Tabs` puts the selected tab into `context`. The tabs and panels read it from there, so `App` never passes it to them.',
      set: { tabs: { status: 'active' }, context: { status: 'active', value: 'selected: preview' } },
      flow: ['provide', 'read-tab-preview', 'read-tab-code', 'read-panel-preview', 'read-panel-code'], code: code(12, 15),
    },
    {
      id: 'click', title: 'The user clicks Code', caption: 'The Code tab calls select. It got that function from `context`, and it is really the state setter that belongs to `Tabs`.',
      set: { 'tab-code': { status: 'active' } }, flow: ['call-select', 'set-state'], code: code(21, 24),
    },
    {
      id: 'tabs-renders', title: 'Tabs renders again', caption: 'The state lives in `Tabs`, so React runs `Tabs` again. It puts the new value into `context`. `App` did not change, so it does not run.',
      set: { app: skipped, tabs: { status: 'rendering', value: 'selected: code' }, context: { status: 'active', value: 'selected: code' } },
      flow: ['provide'], code: code(12, 15), runs: ['Tabs'],
    },
    {
      id: 'readers-render', title: 'Only the readers render', caption: 'React runs the four components that read the `context`. It skips `TabList`, which `App` created and which reads no `context`.',
      set: {
        app: skipped, list: skipped,
        'tab-preview': { status: 'rendering', value: 'Preview' }, 'tab-code': { status: 'rendering', value: 'Code, selected' },
        'panel-preview': { status: 'rendering', value: 'Preview, empty' }, 'panel-code': { status: 'rendering', value: 'Code, shown' },
      },
      flow: ['read-tab-preview', 'read-tab-code', 'read-panel-preview', 'read-panel-code'], code: code(6, 10), runs: ['Tab', 'Tab', 'Panel', 'Panel'],
    },
    {
      id: 'done', title: 'The Code panel appears', caption: 'The parts agree on the selected tab without `App` connecting them. You can rearrange them freely, as long as they stay inside `Tabs`.',
      set: { 'tab-code': { status: 'active' }, 'panel-code': { status: 'active' } }, code: code(31, 42),
    },
  ],
}
