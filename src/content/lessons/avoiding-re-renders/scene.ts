import type { Scene } from '@/engines/viz/scene-schema'

const code = (from: number, to: number) => ({ sample: 'workspace.tsx', lines: [from, to] as [number, number] })
const rendering = { status: 'rendering' } as const
const skipped = { status: 'skipped' } as const

export const scene: Scene = {
  nodes: [
    { id: 'workspace', kind: 'component', label: 'Workspace', shape: 'frame', at: [1.6, 0], about: 'The caller. It makes the elements for the summary and the list, and hands them to `SplitView`. It has no state, so after the first render nothing makes it run.' },
    { id: 'split', kind: 'component', label: 'SplitView', shape: 'square', at: [0.2, 1.4], about: 'Owns the width, and places what it receives on both sides of the divider. When the width changes, it runs, together with what it makes itself.' },
    { id: 'summary', kind: 'component', label: 'Summary', at: [1.6, 1.4], about: 'Adds up every order each time it runs. `Workspace` makes it, and `SplitView` places it as `side`.' },
    { id: 'list', kind: 'component', label: 'OrderList', shape: 'circle', at: [3, 1.4], about: 'Made by `Workspace`, and passed to `SplitView` as `children`. It has no state.' },
    { id: 'width', kind: 'state', label: 'width', shape: 'ring', at: [0, 2.8], about: 'State of `SplitView`: the width of the summary, in pixels. It changes many times a second while the divider is dragged.' },
    { id: 'divider', kind: 'component', label: 'Divider', shape: 'bar', at: [1.1, 2.8], about: 'The line between the panels. `SplitView` makes it, so it runs with `SplitView`. It reports each move with `onResize`.' },
    { id: 'row', kind: 'component', label: 'OrderRow', shape: 'triangle', at: [3, 2.8], about: 'One for each order: 500 in the workspace, three here. Each keeps its own `open`.' },
  ],
  edges: [
    { id: 'split', from: 'workspace', to: 'split', kind: 'renders' },
    { id: 'summary', from: 'workspace', to: 'summary', kind: 'renders' },
    { id: 'list', from: 'workspace', to: 'list', kind: 'renders' },
    { id: 'divider', from: 'split', to: 'divider', kind: 'renders' },
    { id: 'rows', from: 'list', to: 'row', kind: 'renders' },
    { id: 'move', from: 'divider', to: 'width', kind: 'event' },
    { id: 'state', from: 'width', to: 'split', kind: 'returns' },
  ],
  steps: [
    {
      id: 'first', title: 'The first render', caption: '`Workspace` makes the elements for `Summary` and `OrderList`, and hands them to `SplitView`, which places them around the `Divider`. Everything runs once: here for three orders, in the workspace for 500.',
      set: { workspace: rendering, split: rendering, summary: rendering, list: rendering, divider: rendering, row: { status: 'rendering', value: 'all closed' }, width: { value: '280' } },
      flow: ['split', 'summary', 'list', 'divider', 'rows'], code: code(37, 43),
      runs: ['Workspace', 'SplitView', 'Summary', 'Divider', 'OrderList', 'OrderRow', 'OrderRow', 'OrderRow'],
    },
    {
      id: 'drag', title: 'Drag the divider', caption: '`Divider` reports the move, and `SplitView` sets `width`. React runs `SplitView`, and the `Divider` it makes. The summary and the list are the same elements as before, because `Workspace` made them and did not run. React skips them, and no row runs.',
      set: { width: { status: 'active', value: '296' }, split: rendering, divider: rendering, summary: skipped, list: skipped, row: skipped },
      flow: ['move', 'state', 'divider'], code: code(5, 13), runs: ['SplitView', 'Divider'],
    },
    {
      id: 'open', title: 'Open an order', caption: 'The click sets `open` in one `OrderRow`. React runs that row and nothing else. `OrderList` is above it, and the other rows are beside it.',
      set: { row: { status: 'rendering', value: 'one open' } },
      code: code(21, 31), runs: ['OrderRow'],
    },
    {
      id: 'again', title: 'Drag again', caption: 'As before, only `SplitView` and `Divider` run. The open row is skipped with the others, and keeps its state.',
      set: { width: { status: 'active', value: '312' }, split: rendering, divider: rendering, summary: skipped, list: skipped, row: skipped },
      flow: ['move', 'state', 'divider'], code: code(9, 11), runs: ['SplitView', 'Divider'],
    },
  ],
}
