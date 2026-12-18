import type { Scene } from '@/engines/viz/scene-schema'

const code = (from: number, to: number) => ({ sample: 'library.tsx', lines: [from, to] as [number, number] })
const rendering = { status: 'rendering' } as const
const skipped = { status: 'skipped' } as const

export const scene: Scene = {
  nodes: [
    { id: 'page', kind: 'component', label: 'PhotoLibrary', shape: 'frame', at: [1.6, 0], about: 'The photo library. It keeps two values: `text`, what the field shows, and `filter`, what the grid shows.' },
    { id: 'text', kind: 'state', label: 'text', at: [0, 1.3], about: 'What the field shows. It is set urgently, so each letter appears at once.' },
    { id: 'start', kind: 'function', label: 'startTransition', shape: 'square', at: [1.6, 1.3], about: 'Marks `setFilter` as not urgent. React may work on it between other updates, and drop it when a newer one comes.' },
    { id: 'filter', kind: 'state', label: 'filter', shape: 'ring', at: [3.2, 1.3], about: 'What the grid shows. Set in a transition.' },
    { id: 'pending', kind: 'state', label: 'isPending', shape: 'triangle', at: [4.8, 1.3], about: 'True while the transition has not been shown. The page dims the grid and says “Updating the photos…”.' },
    { id: 'grid', kind: 'component', label: 'Grid', shape: 'circle', at: [1.6, 2.6], about: 'The slow part, wrapped in `memo`, so the urgent render skips it while its props stay the same.' },
    { id: 'tile', kind: 'component', label: 'PhotoTile', shape: 'bar', at: [3.2, 2.6], about: 'One photo. Each takes 8 ms to draw here. React can stop between two of them.' },
  ],
  edges: [
    { id: 'type', from: 'page', to: 'text', kind: 'returns' },
    { id: 'mark', from: 'page', to: 'start', kind: 'calls' },
    { id: 'set', from: 'start', to: 'filter', kind: 'returns' },
    { id: 'busy', from: 'page', to: 'pending', kind: 'returns' },
    { id: 'draw', from: 'page', to: 'grid', kind: 'renders' },
    { id: 'tiles', from: 'grid', to: 'tile', kind: 'renders' },
  ],
  steps: [
    {
      id: 'b', title: 'The key “b”', caption: 'The field’s update is urgent. React renders `PhotoLibrary` at once: the field shows “b”, `isPending` is true, and `memo` lets `Grid` skip this render.',
      set: { page: rendering, text: { status: 'active', value: 'b' }, start: { status: 'active' }, filter: { value: '(empty)' }, pending: { status: 'active', value: 'true' }, grid: skipped },
      flow: ['type', 'mark', 'busy'], code: code(10, 12), runs: ['PhotoLibrary'],
    },
    {
      id: 'transition', title: 'The transition', caption: 'Then the transition, with `filter` “b”. React renders `Grid` one `PhotoTile` at a time, and lets the browser in after each.',
      set: { page: rendering, filter: { status: 'active', value: 'b, not shown' }, grid: rendering, tile: { status: 'rendering', value: '1 of 2' } },
      flow: ['set', 'draw', 'tiles'], code: code(19, 21), runs: ['PhotoLibrary', 'Grid', 'PhotoTile'],
    },
    {
      id: 'be', title: '“e” arrives', caption: 'The browser had a key waiting. React drops the half-done grid for “b”, and renders the urgent update first: the field shows “be”.',
      set: { page: rendering, text: { status: 'active', value: 'be' }, filter: { value: '(empty)' }, pending: { status: 'active', value: 'true' }, grid: skipped, tile: { value: 'dropped' } },
      flow: ['type', 'mark'], code: code(11, 11), runs: ['PhotoLibrary'],
    },
    {
      id: 'again', title: 'The last filter', caption: 'The transition starts again with “be”, and finishes. The grid is shown once, for “be”. The grid for “b” never was.',
      set: { page: rendering, filter: { status: 'active', value: 'be' }, pending: { status: 'active', value: 'false' }, grid: rendering, tile: { status: 'rendering', value: '1 of 1' } },
      flow: ['set', 'draw', 'tiles', 'busy'], code: code(18, 21), runs: ['PhotoLibrary', 'Grid', 'PhotoTile'],
    },
  ],
}
