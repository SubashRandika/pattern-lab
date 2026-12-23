import type { Scene } from '@/engines/viz/scene-schema'

const hut = (from: number, to: number) => ({ sample: 'hut-page.tsx', lines: [from, to] as [number, number] })
const fold = (from: number, to: number) => ({ sample: 'fold.tsx', lines: [from, to] as [number, number] })
const rendering = { status: 'rendering' } as const

export const scene: Scene = {
  nodes: [
    { id: 'page', kind: 'component', label: 'HutPage', shape: 'frame', at: [0, 0], about: 'A Server Component. It reads the hut from the database. Its code never leaves the server.' },
    { id: 'notes', kind: 'component', label: 'RouteNotes', shape: 'circle', at: [0, 1.5], about: 'A Server Component. It formats the way up with a large library, and the library stays on the server with it.' },
    { id: 'payload', kind: 'state', label: 'payload', shape: 'ring', at: [1.6, 0.75], about: 'What the server sends for React: the results of the Server Components, and for each Client Component its file and its props.' },
    { id: 'fold', kind: 'component', label: 'Fold', shape: 'square', at: [1.6, 2.3], about: 'A Client Component. It runs on the server for the first HTML, and in the browser from then on.' },
    { id: 'screen', kind: 'element', label: 'Browser', at: [3.2, 2.3], about: 'The page in the browser: what the visitor sees and clicks.' },
  ],
  edges: [
    { id: 'asks', from: 'page', to: 'notes', kind: 'renders' },
    { id: 'page-result', from: 'page', to: 'payload', kind: 'returns' },
    { id: 'notes-result', from: 'notes', to: 'payload', kind: 'returns' },
    { id: 'props', from: 'payload', to: 'fold', kind: 'props' },
    { id: 'shows', from: 'fold', to: 'screen', kind: 'renders' },
    { id: 'click', from: 'screen', to: 'fold', kind: 'event' },
  ],
  steps: [
    {
      id: 'page', title: 'On the server: the page', caption: '`HutPage` waits for the hut and describes the page. It hands `RouteNotes` to `Fold` as `children`.',
      set: { page: { ...rendering, value: 'Stone Hut' } }, flow: ['asks'], code: hut(5, 14), runs: ['HutPage'],
    },
    {
      id: 'notes', title: 'On the server: the notes', caption: '`RouteNotes` was written by a Server Component, so it runs on the server too. What is left of it is a few paragraphs.',
      set: { notes: { ...rendering, value: '3 lines' } }, flow: ['notes-result'], code: hut(13, 13), runs: ['RouteNotes'],
    },
    {
      id: 'payload', title: 'The payload', caption: 'The `payload` holds the results. For `Fold` it holds no result, only which file to load and its props: the title, and the finished notes.',
      set: { payload: { status: 'active', value: 'Fold + notes' } }, flow: ['page-result'], code: hut(12, 14),
    },
    {
      id: 'html', title: 'Still on the server: the HTML', caption: 'Now `Fold` runs on the server, with its first state: closed. The visitor can read the page before any JavaScript has arrived.',
      set: { fold: { ...rendering, value: 'closed' }, screen: { status: 'active', value: 'readable' } }, flow: ['props', 'shows'], code: fold(5, 9), runs: ['Fold'],
    },
    {
      id: 'browser', title: 'In the browser', caption: 'The browser loads the file of `Fold` and runs it once more. Now its button works. `HutPage` and `RouteNotes` do not run here: their code was never sent.',
      set: { fold: rendering, page: { status: 'skipped' }, notes: { status: 'skipped' }, screen: { status: 'active', value: 'button works' } }, flow: ['props'], code: fold(10, 12), runs: ['Fold'],
    },
    {
      id: 'click', title: 'The click', caption: '`Fold` opens and shows its `children`. The notes came with the page, so nothing is asked of the server.',
      set: { fold: { ...rendering, value: 'open' }, screen: { status: 'active', value: 'shows the notes' } }, flow: ['click', 'shows'], code: fold(13, 13), runs: ['Fold'],
    },
  ],
}
