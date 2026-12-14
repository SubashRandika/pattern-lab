import type { Scene } from '@/engines/viz/scene-schema'

const code = (from: number, to: number) => ({ sample: 'log-view.tsx', lines: [from, to] as [number, number] })
const rendering = { status: 'rendering' } as const

export const scene: Scene = {
  nodes: [
    { id: 'rows', kind: 'function', label: 'visibleRows', shape: 'bar', at: [0, 0], about: 'Works out which lines to draw: those in view, and three more on each side, so that a quick scroll finds them ready.' },
    { id: 'view', kind: 'component', label: 'LogView', shape: 'square', at: [1.5, 0], about: 'The box that scrolls. It keeps only the number of the first line in view, and draws a window of lines.' },
    { id: 'top', kind: 'state', label: 'top', shape: 'ring', at: [3, 0], about: 'State of `LogView`: the first line in view. It changes only when a scroll crosses a line, not at every pixel.' },
    { id: 'list', kind: 'element', label: 'ul', at: [1.5, 1.4], about: 'As tall as all 1,000 lines together, so that the scroll bar covers the whole log. Most of it is empty.' },
    { id: 'row', kind: 'component', label: 'Row', shape: 'circle', at: [0.6, 2.8], about: 'One line, wrapped in `memo`, placed at its own height in the list. Its key is the line’s id.' },
    { id: 'rest', kind: 'element', label: 'Lines not drawn', at: [2.4, 2.8], about: 'Every other line. They exist as data, and nothing on the page stands for them.' },
  ],
  edges: [
    { id: 'state', from: 'top', to: 'view', kind: 'returns' },
    { id: 'ask', from: 'view', to: 'rows', kind: 'calls' },
    { id: 'window', from: 'rows', to: 'view', kind: 'returns' },
    { id: 'draws', from: 'view', to: 'list', kind: 'renders' },
    { id: 'places', from: 'list', to: 'row', kind: 'renders' },
  ],
  steps: [
    {
      id: 'first', title: 'The first render', caption: 'The box shows three lines. `LogView` asks `visibleRows` for its window: the three in view, and three more below. Six `Row`s run, and the other 994 lines put nothing on the page.',
      set: { view: rendering, top: { value: '0' }, rows: { status: 'active', value: 'lines 1–6' }, list: rendering, row: { status: 'rendering', value: 'lines 1–6' }, rest: { value: '994 lines' } },
      flow: ['state', 'ask', 'window', 'draws', 'places'], code: code(18, 33),
      runs: ['LogView', 'Row', 'Row', 'Row', 'Row', 'Row', 'Row'],
    },
    {
      id: 'scroll', title: 'Scroll down two lines', caption: '`top` becomes 2, and the window becomes lines 1 to 8. Lines 1 to 6 keep their keys and their props, so `memo` skips them. Only the two new rows run.',
      set: { view: rendering, top: { status: 'active', value: '2' }, rows: { status: 'active', value: 'lines 1–8' }, row: { status: 'rendering', value: 'lines 7–8 new' }, rest: { value: '992 lines' } },
      flow: ['state', 'ask', 'window', 'places'], code: code(24, 28), runs: ['LogView', 'Row', 'Row'],
    },
    {
      id: 'jump', title: 'Jump far down', caption: 'Dragging the scroll bar to line 101 makes the window lines 98 to 106. All nine rows are new and run, and the eight old ones leave the page. However far the log goes, there are never more than nine.',
      set: { view: rendering, top: { status: 'active', value: '100' }, rows: { status: 'active', value: 'lines 98–106' }, row: { status: 'rendering', value: 'lines 98–106' }, rest: { value: '991 lines' } },
      flow: ['state', 'ask', 'window', 'places'], code: code(26, 30), runs: ['LogView', 'Row', 'Row', 'Row', 'Row', 'Row', 'Row', 'Row', 'Row', 'Row'],
    },
  ],
}
