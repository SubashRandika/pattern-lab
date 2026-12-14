import type { Scene } from '@/engines/viz/scene-schema'

const code = (from: number, to: number) => ({ sample: 'notes.tsx', lines: [from, to] as [number, number] })
const rendering = { status: 'rendering' } as const
const skipped = { status: 'skipped' } as const

export const scene: Scene = {
  nodes: [
    { id: 'notes', kind: 'component', label: 'Notes', shape: 'square', at: [1, 0], about: 'The page that everybody opens: a note and a button. Its own code is downloaded with the page.' },
    { id: 'load', kind: 'function', label: 'loadExport', at: [3.2, 0], about: '`import(\'./pdf-export\')`. The bundler puts the exporter into a file of its own, and this downloads it. The browser downloads a file only once.' },
    { id: 'suspense', kind: 'element', label: 'Suspense', shape: 'triangle', at: [1, 1.4], about: 'The boundary around the exporter only. While anything inside it waits for code, it shows its fallback instead.' },
    { id: 'lazy', kind: 'state', label: 'lazy', shape: 'ring', at: [3.2, 1.4], about: 'Made once, at the top of the file. It calls `loadExport` the first time it is drawn, and keeps the component it receives.' },
    { id: 'loading', kind: 'component', label: 'Loading', shape: 'bar', at: [0, 2.8], about: 'The fallback: a line with `role="status"`, so that screen readers say that something is loading.' },
    { id: 'pdf', kind: 'component', label: 'PdfExport', shape: 'circle', at: [2.1, 2.8], about: 'The large exporter that few people use. Its code is not part of the page until somebody asks for it.' },
  ],
  edges: [
    { id: 'draw', from: 'notes', to: 'suspense', kind: 'renders' },
    { id: 'call', from: 'lazy', to: 'load', kind: 'calls' },
    { id: 'ready', from: 'load', to: 'lazy', kind: 'returns' },
    { id: 'fallback', from: 'suspense', to: 'loading', kind: 'renders' },
    { id: 'show', from: 'suspense', to: 'pdf', kind: 'renders' },
    { id: 'code', from: 'lazy', to: 'pdf', kind: 'returns' },
  ],
  steps: [
    {
      id: 'first', title: 'Only the notes', caption: '`Notes` runs. `PdfExport` is not on the page, so `lazy` has not called `loadExport`, and the exporter is not downloaded.',
      set: { notes: rendering, lazy: { status: 'active', value: 'nothing yet' } },
      code: code(3, 4), runs: ['Notes'],
    },
    {
      id: 'click', title: 'Export as PDF', caption: 'The click changes `exporting` in a transition. `Notes` runs and draws `PdfExport` for the first time, so `lazy` calls `loadExport`. The code is not there yet, and the boundary is new, so React shows its fallback. The note stays where it is.',
      set: { notes: rendering, lazy: { status: 'active', value: 'downloading' }, load: { status: 'active' }, suspense: { status: 'active' }, loading: rendering },
      flow: ['draw', 'call', 'fallback'], code: code(12, 18), runs: ['Notes', 'Loading'],
    },
    {
      id: 'arrives', title: 'The code arrives', caption: 'React tries again inside the boundary. `PdfExport` runs and takes the place of `Loading`. `Notes` does not run: nothing changed there.',
      set: { lazy: { status: 'active', value: 'has PdfExport' }, load: { status: 'active' }, suspense: { status: 'active' }, loading: skipped, pdf: rendering },
      flow: ['ready', 'code', 'show'], code: code(17, 17), runs: ['PdfExport'],
    },
    {
      id: 'close', title: 'Closed', caption: '`exporting` is `false` again. `Notes` runs, and `PdfExport` leaves the page. `lazy` keeps the component it received.',
      set: { notes: rendering, pdf: skipped },
      code: code(15, 15), runs: ['Notes'],
    },
    {
      id: 'again', title: 'Opened again', caption: '`lazy` already has `PdfExport`, so it runs at once. No fallback, and no second download.',
      set: { notes: rendering, lazy: { status: 'active' }, suspense: { status: 'active' }, pdf: rendering },
      flow: ['draw', 'code', 'show'], code: code(15, 18), runs: ['Notes', 'PdfExport'],
    },
  ],
}
