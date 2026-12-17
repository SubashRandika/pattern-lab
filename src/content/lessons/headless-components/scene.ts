import type { Scene } from '@/engines/viz/scene-schema'

const parts = (from: number, to: number) => ({ sample: 'combobox.tsx', lines: [from, to] as [number, number] })
const page = (from: number, to: number) => ({ sample: 'city-search.tsx', lines: [from, to] as [number, number] })
const runs = (value: string) => ({ status: 'rendering', value }) as const
const rendering = { status: 'rendering' } as const

export const scene: Scene = {
  nodes: [
    { id: 'page', kind: 'component', label: 'CitySearch', shape: 'frame', at: [1.5, 0], about: 'The page’s side: which cities there are, every word, and every colour. It has no code about keys.' },
    { id: 'combobox', kind: 'component', label: 'Combobox', shape: 'square', at: [1.5, 1.2], about: 'Owns the behaviour: what is open, what is active, and what a choice does. It draws nothing.' },
    { id: 'active', kind: 'state', label: 'active', shape: 'ring', at: [3.1, 1.2], about: 'The place in the list that the arrow keys have reached. It is state of Combobox.' },
    { id: 'input', kind: 'component', label: 'Input', shape: 'circle', at: [0, 2.5], about: 'The text field. It passes keys to Combobox, and tells screen readers which option is active.' },
    { id: 'list', kind: 'component', label: 'List', shape: 'bar', at: [2.2, 2.4], about: 'The list of options. It is on the page only while there is something to choose.' },
    { id: 'lisbon', kind: 'component', label: 'Option', shape: 'triangle', at: [1.5, 3.6], about: 'One option. It knows its place in the list, and says whether it is the active one.' },
    { id: 'london', kind: 'component', label: 'Option', shape: 'triangle', at: [2.9, 3.6], about: 'One option. It knows its place in the list, and says whether it is the active one.' },
  ],
  edges: [
    { id: 'page-combobox', from: 'page', to: 'combobox', kind: 'props' },
    { id: 'combobox-active', from: 'combobox', to: 'active', kind: 'returns' },
    { id: 'input-combobox', from: 'input', to: 'combobox', kind: 'event' },
    { id: 'combobox-list', from: 'combobox', to: 'list', kind: 'context' },
    { id: 'list-lisbon', from: 'list', to: 'lisbon', kind: 'renders' },
    { id: 'list-london', from: 'list', to: 'london', kind: 'renders' },
  ],
  steps: [
    {
      id: 'start', title: 'Closed', caption: '`CitySearch` arranges the parts and gives them their looks. `List` runs and shows nothing, because nothing is open yet.',
      set: { page: rendering, combobox: runs('closed'), active: { value: '0' }, input: rendering, list: runs('empty'), lisbon: { value: 'not made' }, london: { value: 'not made' } },
      flow: ['page-combobox'], code: page(14, 22), runs: ['CitySearch', 'Combobox', 'Input', 'List'],
    },
    {
      id: 'type', title: 'Someone types “l”', caption: 'The text belongs to the page, so `CitySearch` runs and finds two cities. `Combobox` opens, and starts at the first.',
      set: { page: rendering, combobox: runs('open'), active: { status: 'active', value: '0' }, input: runs('l'), list: runs('open'), lisbon: runs('Lisbon, active'), london: runs('London') },
      flow: ['input-combobox', 'page-combobox', 'combobox-list', 'list-lisbon', 'list-london'], code: parts(26, 26), runs: ['CitySearch', 'Combobox', 'Input', 'List', 'Option', 'Option'],
    },
    {
      id: 'down', title: 'Arrow down', caption: '`Combobox` moves on by one, and every part that reads it follows. **`CitySearch` does not run.** It never hears of the key.',
      set: { page: { status: 'skipped' }, combobox: runs('open'), active: { status: 'active', value: '1' }, input: rendering, list: rendering, lisbon: runs('Lisbon'), london: runs('London, active') },
      flow: ['input-combobox', 'combobox-active', 'combobox-list'], code: parts(36, 45), runs: ['Combobox', 'Input', 'List', 'Option', 'Option'],
    },
    {
      id: 'look', title: 'What is so, and how it looks', caption: '`Option` says that it is active, in two attributes. A screen reader uses `aria-selected`. The page’s CSS turns `data-active` into a blue row.',
      set: { page: { status: 'active' }, london: { status: 'active' } }, code: page(5, 9),
    },
    {
      id: 'enter', title: 'Enter', caption: '`Combobox` hands the name of the active option to the page, and closes. React removes the list with both options.',
      set: { page: rendering, combobox: runs('closed'), active: { value: '1' }, input: runs('London'), list: runs('empty'), lisbon: { value: 'gone' }, london: { value: 'gone' } },
      flow: ['input-combobox', 'page-combobox'], code: parts(28, 28), runs: ['CitySearch', 'Combobox', 'Input', 'List'],
    },
  ],
}
