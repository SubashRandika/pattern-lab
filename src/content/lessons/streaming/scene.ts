import type { Scene } from '@/engines/viz/scene-schema'

const page = (from: number, to: number) => ({ sample: 'resort-page.tsx', lines: [from, to] as [number, number] })
const rendering = { status: 'rendering' } as const
const active = { status: 'active' } as const

export const scene: Scene = {
  nodes: [
    { id: 'visitor', kind: 'element', label: 'Visitor', at: [0, 1.2], about: 'Asks once, and gets one answer. It arrives in pieces, and the browser shows each at once.' },
    { id: 'page', kind: 'component', label: 'ResortPage', shape: 'frame', at: [1.6, 0], about: 'Runs on the server. It waits for nothing itself.' },
    { id: 'snow', kind: 'component', label: 'SnowReport', shape: 'triangle', at: [3.2, 0], about: 'In a Suspense of its own. Its data takes 1.5 seconds.' },
    { id: 'lifts', kind: 'component', label: 'Lifts', shape: 'circle', at: [3.2, 1.3], about: 'In a Suspense of its own too. Its data takes 0.5 seconds.' },
    { id: 'html', kind: 'state', label: 'HTML', shape: 'ring', at: [1.6, 2.4], about: 'The one answer. It stays open until the last part is in it.' },
  ],
  edges: [
    { id: 'ask', from: 'visitor', to: 'page', kind: 'event' },
    { id: 'to-snow', from: 'page', to: 'snow', kind: 'renders' },
    { id: 'to-lifts', from: 'page', to: 'lifts', kind: 'renders' },
    { id: 'shell', from: 'page', to: 'html', kind: 'returns' },
    { id: 'lifts-out', from: 'lifts', to: 'html', kind: 'returns' },
    { id: 'snow-out', from: 'snow', to: 'html', kind: 'returns' },
    { id: 'send', from: 'html', to: 'visitor', kind: 'returns' },
  ],
  steps: [
    {
      id: 'visit', title: 'A visit', caption: 'The visitor asks for the page. `ResortPage` runs on the server, and does not wait for any data.',
      set: { visitor: { ...active, value: 'waits' }, page: rendering }, flow: ['ask'], code: page(5, 8), runs: ['ResortPage'],
    },
    {
      id: 'start', title: 'Both parts start', caption: '`SnowReport` and `Lifts` ask for their data at the same time. Both have to wait.',
      set: { snow: { ...rendering, value: 'asks' }, lifts: { ...rendering, value: 'asks' } }, flow: ['to-snow', 'to-lifts'], code: page(9, 14), runs: ['SnowReport', 'Lifts'],
    },
    {
      id: 'first', title: 'The first piece', caption: 'The title and the two fallbacks are ready, so the server sends them. The status 200 goes out too.',
      set: { html: { ...active, value: 'title' }, visitor: { ...active, value: 'reads the title' } }, flow: ['shell', 'send'], code: page(8, 9),
    },
    {
      id: 'lifts', title: 'The quick part', caption: '`Lifts` stands last on the page, but is ready first. A small script in the `HTML` puts it in place.',
      set: { lifts: { ...active, value: 'ready' }, html: { ...active, value: 'and lifts' }, visitor: { ...active, value: 'sees the lifts' } }, flow: ['lifts-out', 'send'], code: page(12, 14),
    },
    {
      id: 'snow', title: 'The slow part', caption: '`SnowReport` follows a second later, in the same answer. Then the server closes it.',
      set: { snow: { ...active, value: 'ready' }, html: { ...active, value: 'complete' }, visitor: { ...active, value: 'sees it all' } }, flow: ['snow-out', 'send'], code: page(9, 11),
    },
  ],
}
