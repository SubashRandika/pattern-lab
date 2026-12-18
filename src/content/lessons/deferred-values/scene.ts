import type { Scene } from '@/engines/viz/scene-schema'

const code = (from: number, to: number) => ({ sample: 'entries.tsx', lines: [from, to] as [number, number] })
const rendering = { status: 'rendering' } as const
const skipped = { status: 'skipped' } as const

export const scene: Scene = {
  nodes: [
    { id: 'page', kind: 'component', label: 'DictionaryPage', shape: 'frame', at: [1.8, 0], about: 'The page. It owns `query`, and its search box from the design system sets it. You cannot change how.' },
    { id: 'search', kind: 'component', label: 'SearchBox', at: [0, 1.3], about: 'From the design system. It shows `query`, so each letter appears at once.' },
    { id: 'entries', kind: 'component', label: 'Entries', at: [1.8, 1.3], about: 'Yours. It receives `query`, and keeps a deferred copy of it for the slow list.' },
    { id: 'hook', kind: 'function', label: 'useDeferredValue', shape: 'square', at: [3.6, 1.3], about: 'In an urgent render, it returns the old value. Then React renders again in the background with the new one, and drops that render when a newer value comes.' },
    { id: 'deferred', kind: 'state', label: 'deferredQuery', shape: 'ring', at: [5.2, 1.3], about: 'The query, one step behind. The list shows this one.' },
    { id: 'list', kind: 'component', label: 'EntryList', shape: 'circle', at: [1.8, 2.6], about: 'The slow list, wrapped in `memo`: while its `query` is the same, it is skipped.' },
    { id: 'entry', kind: 'component', label: 'Entry', shape: 'bar', at: [3.6, 2.6], about: 'One word. Each takes 8 ms to lay out here. React can stop between two of them.' },
  ],
  edges: [
    { id: 'show-search', from: 'page', to: 'search', kind: 'renders' },
    { id: 'show-entries', from: 'page', to: 'entries', kind: 'renders' },
    { id: 'ask', from: 'entries', to: 'hook', kind: 'calls' },
    { id: 'answer', from: 'hook', to: 'deferred', kind: 'returns' },
    { id: 'show-list', from: 'entries', to: 'list', kind: 'renders' },
    { id: 'rows', from: 'list', to: 'entry', kind: 'renders' },
  ],
  steps: [
    {
      id: 'b', title: 'The key “b”', caption: 'The page renders with `query` “b”, and the field shows it. In this urgent render, `useDeferredValue` returns the old value, so `memo` skips `EntryList`.',
      set: { page: rendering, search: rendering, entries: rendering, hook: { status: 'active' }, deferred: { status: 'active', value: '(empty)' }, list: skipped },
      flow: ['show-search', 'show-entries', 'ask', 'answer'], code: code(6, 7), runs: ['DictionaryPage', 'SearchBox', 'Entries'],
    },
    {
      id: 'background', title: 'In the background', caption: 'Then React renders `Entries` again, with `deferredQuery` “b”. `EntryList` runs, one `Entry` at a time, and the browser gets a turn after each.',
      set: { entries: rendering, deferred: { status: 'active', value: 'b, not shown' }, list: rendering, entry: { status: 'rendering', value: '1 of 3' } },
      flow: ['answer', 'show-list', 'rows'], code: code(12, 14), runs: ['Entries', 'EntryList', 'Entry'],
    },
    {
      id: 'be', title: '“e” arrives', caption: 'The browser had a key waiting. React drops the background render for “b”, and the urgent render for “be” comes first.',
      set: { page: rendering, search: rendering, entries: rendering, deferred: { status: 'active', value: '(empty)' }, list: skipped, entry: { value: 'dropped' } },
      flow: ['show-search', 'show-entries', 'ask'], code: code(6, 6), runs: ['DictionaryPage', 'SearchBox', 'Entries'],
    },
    {
      id: 'again', title: 'The last query', caption: 'The background render starts again with “be”, and finishes. The list is shown once, for “be”. The list for “b” never was.',
      set: { entries: rendering, deferred: { status: 'active', value: 'be' }, list: rendering, entry: { status: 'rendering', value: '2 of 2' } },
      flow: ['answer', 'show-list', 'rows'], code: code(11, 14), runs: ['Entries', 'EntryList', 'Entry', 'Entry'],
    },
  ],
}
