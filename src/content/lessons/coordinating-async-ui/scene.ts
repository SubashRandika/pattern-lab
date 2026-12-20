import type { Scene } from '@/engines/viz/scene-schema'

const page = (from: number, to: number) => ({ sample: 'match-page.tsx', lines: [from, to] as [number, number] })
const loads = (from: number, to: number) => ({ sample: 'loads.ts', lines: [from, to] as [number, number] })
const waiting = { value: 'loading' } as const

export const scene: Scene = {
  nodes: [
    { id: 'page', kind: 'component', label: 'MatchPage', shape: 'frame', at: [1.6, 0], about: 'The match page. It keeps the loads of the open match, and changes the match in a transition.' },
    { id: 'match', kind: 'state', label: 'match', shape: 'ring', at: [0, 1.3], about: 'The loads of one match: a promise for the score, the line-ups, the commentary and the statistics. `loadMatch` starts them all at once.' },
    { id: 'server', kind: 'function', label: 'Server', at: [3.2, 0], about: 'Answers the score after 0.3 s, the line-ups after 0.5 s, the chart’s code after 0.6 s, the statistics after 0.7 s and the commentary after 0.9 s.' },
    { id: 'part', kind: 'component', label: 'Part', shape: 'square', at: [1.6, 1.3], about: 'An error boundary and a Suspense boundary in one place. The page’s part holds the score and the line-ups, which appear together.' },
    { id: 'score', kind: 'component', label: 'Score', shape: 'circle', at: [0.3, 2.6], about: 'The score. With the line-ups beside it, in the page’s part.' },
    { id: 'commentary', kind: 'component', label: 'Commentary', shape: 'triangle', at: [1.6, 2.6], about: 'The commentary, in a part of its own, with a key from the match.' },
    { id: 'statistics', kind: 'component', label: 'Statistics', shape: 'bar', at: [2.9, 2.6], about: 'The statistics chart, in a part of its own. Its code and its data load together.' },
  ],
  edges: [
    { id: 'keep', from: 'page', to: 'match', kind: 'returns' },
    { id: 'ask', from: 'page', to: 'server', kind: 'calls' },
    { id: 'wrap', from: 'page', to: 'part', kind: 'renders' },
    { id: 'first', from: 'part', to: 'score', kind: 'renders' },
    { id: 'later1', from: 'part', to: 'commentary', kind: 'renders' },
    { id: 'later2', from: 'part', to: 'statistics', kind: 'renders' },
  ],
  steps: [
    {
      id: 'start', title: 'Everything starts', caption: '`loadMatch` asks the server for the score, the line-ups, the commentary, the statistics and the chart’s code, all at once. The page says “Loading the match…”.',
      set: { match: { status: 'active', value: 'Rovers v United' }, server: { status: 'active', value: '5 requests' }, part: { status: 'active', value: 'loading' }, score: waiting, commentary: waiting, statistics: waiting },
      flow: ['keep', 'ask'], code: loads(11, 14),
    },
    {
      id: 'together', title: '0.5 s: together', caption: 'The score came at 0.3 s and waited for the line-ups in the same part. At 0.5 s both appear. The commentary and the statistics say that they are loading.',
      set: { part: { status: 'active', value: 'shown' }, score: { status: 'active', value: 'Rovers 2–1 United' }, commentary: waiting, statistics: waiting },
      flow: ['first'], code: page(20, 22),
    },
    {
      id: 'statistics', title: '0.8 s: statistics', caption: 'Code and data were both there at 0.7 s. React shows newly loaded parts about 0.3 s apart, so the statistics appear at 0.8 s.',
      set: { statistics: { status: 'active', value: 'shown' }, commentary: waiting },
      flow: ['later2'], code: page(24, 24),
    },
    {
      id: 'commentary', title: '1.1 s: commentary', caption: 'The commentary came at 0.9 s, and appears 0.3 s after the statistics. Each part arrived on its own, and the page changed three times, not five.',
      set: { commentary: { status: 'active', value: 'shown' } },
      flow: ['later1'], code: page(23, 23),
    },
    {
      id: 'change', title: 'Another match', caption: 'The visitor opens City v Athletic. The new loads start at once, in a transition: the old match stays on screen, and the list says that it is busy.',
      set: { match: { status: 'active', value: 'City v Athletic' }, server: { status: 'active', value: '4 requests' }, page: { status: 'active', value: 'busy' }, score: { value: 'Rovers 2–1 United' } },
      flow: ['keep', 'ask'], code: page(15, 15),
    },
    {
      id: 'new', title: 'The new match', caption: 'When the new score and line-ups are ready, the page shows them. The commentary and the statistics are new parts, because of their keys: they say that they are loading, and never show the old match.',
      set: { page: { value: 'ready' }, score: { status: 'active', value: 'City 0–0 Athletic' }, commentary: waiting, statistics: waiting },
      flow: ['first', 'later1', 'later2'], code: page(23, 24),
    },
  ],
}
