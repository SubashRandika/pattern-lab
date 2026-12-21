import type { Scene } from '@/engines/viz/scene-schema'

const lines = (sample: string, from: number, to: number) => ({ sample, lines: [from, to] as [number, number] })

export const scene: Scene = {
  nodes: [
    { id: 'page', kind: 'component', label: 'DayPage', shape: 'frame', at: [1.6, 0], about: 'The page of one desk. It owns what is only true here: the day that is open, and the text in Find a pet.' },
    { id: 'search', kind: 'state', label: 'search', at: [3.2, 0], about: 'Client state. The page owns it, so it is always right, and nobody else needs it.' },
    { id: 'provider', kind: 'component', label: 'BookProvider', shape: 'square', at: [0, 1.3], about: 'Asks the server for a day, once for all the parts that show it, and again when its copy is too old or something has changed.' },
    { id: 'header', kind: 'component', label: 'DayHeader', shape: 'triangle', at: [1.6, 1.3], about: 'Shows how many appointments the day has. It reads the shared copy.' },
    { id: 'list', kind: 'component', label: 'DayList', shape: 'circle', at: [3.2, 1.3], about: 'Shows the appointments, and can cancel one. It reads the same copy as the header.' },
    { id: 'copies', kind: 'state', label: 'copies', shape: 'ring', at: [0, 2.6], about: 'What the server said about each day, and when it was asked. It can be out of date.' },
    { id: 'server', kind: 'function', label: 'loadDay', shape: 'bar', at: [1.6, 2.6], about: 'The server. It owns the appointments, and every desk of the practice changes them.' },
  ],
  edges: [
    { id: 'show-header', from: 'page', to: 'header', kind: 'renders' },
    { id: 'show-list', from: 'page', to: 'list', kind: 'renders' },
    { id: 'type', from: 'page', to: 'search', kind: 'returns' },
    { id: 'keep', from: 'provider', to: 'copies', kind: 'returns' },
    { id: 'ask', from: 'provider', to: 'server', kind: 'calls' },
    { id: 'read-header', from: 'copies', to: 'header', kind: 'context' },
    { id: 'read-list', from: 'copies', to: 'list', kind: 'context' },
  ],
  steps: [
    {
      id: 'ask', title: 'Both parts want Monday', caption: '`DayHeader` and `DayList` both ask for Monday. `BookProvider` asks the server once.',
      set: { page: { value: 'Monday' }, provider: { status: 'active' }, server: { status: 'active', value: '3 on Monday' }, copies: { value: '(none)' }, header: { value: 'loading…' }, search: { value: '(empty)' } },
      flow: ['ask'], code: lines('book-provider.tsx', 24, 27),
    },
    {
      id: 'copy', title: 'One copy', caption: 'The answer is kept once, with the time of the request. Both parts read it, so they cannot disagree.',
      set: { copies: { status: 'active', value: '3, just read' }, header: { status: 'rendering', value: '3' }, list: { status: 'rendering', value: '3' } },
      flow: ['keep', 'read-header', 'read-list'], code: lines('book-provider.tsx', 18, 21),
    },
    {
      id: 'search', title: 'Find a pet', caption: 'Somebody types “mil”. The text belongs to this page alone: the server is not asked, and the copy does not change.',
      set: { page: { status: 'rendering' }, search: { status: 'active', value: 'mil' }, list: { status: 'rendering', value: 'Milo only' }, header: { status: 'rendering' } },
      flow: ['type'], code: lines('practice-book.tsx', 9, 10),
    },
    {
      id: 'other', title: 'The other desk', caption: 'The other desk books Poppy. The server has 4 now. The copy still says 3, and has no way to know.',
      set: { server: { status: 'active', value: '4 on Monday' }, copies: { value: '3, older' } },
      code: lines('appointments.ts', 33, 35),
    },
    {
      id: 'cancel', title: 'A change', caption: 'This desk cancels Milo. When the server has done it, `DayList` asks for the day again, and does not guess the result.',
      set: { list: { status: 'active' }, server: { status: 'active', value: '3 on Monday' } },
      flow: ['ask'], code: lines('day-parts.tsx', 20, 23),
    },
    {
      id: 'again', title: 'The new copy', caption: 'Both parts show the new day: Milo is gone, and Poppy is there. The text “mil” is still in the field, because nobody touched it.',
      set: { copies: { status: 'active', value: '3, just read' }, header: { status: 'rendering', value: '3' }, list: { status: 'rendering', value: 'no match' }, search: { value: 'mil' } },
      flow: ['keep', 'read-header', 'read-list'], code: lines('day-parts.tsx', 17, 18),
    },
  ],
}
