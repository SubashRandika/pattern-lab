import type { Scene } from '@/engines/viz/scene-schema'

const code = (from: number, to: number) => ({ sample: 'search.tsx', lines: [from, to] as [number, number] })
const skipped = { status: 'skipped' } as const

export const scene: Scene = {
  nodes: [
    { id: 'app', kind: 'component', label: 'App', shape: 'frame', at: [1.15, 0], about: 'Your code. It decides how results look by writing showResults, but does not decide when that runs.' },
    { id: 'search', kind: 'component', label: 'Search', shape: 'square', at: [0, 1], about: 'Owns the behaviour: the search text and the filtering. It has no idea how results look.' },
    { id: 'show', kind: 'function', label: 'showResults', shape: 'circle', at: [2.3, 1], about: 'The render prop. App writes this function, and Search calls it with the results.' },
    { id: 'input', kind: 'element', label: '<input>', shape: 'bar', at: [0, 2.2], about: 'The search box, drawn by Search.' },
    { id: 'results', kind: 'component', label: 'Results', shape: 'triangle', at: [1.4, 2.2], about: 'Chosen by App, but it ends up inside Search, because Search puts the returned elements there.' },
  ],
  edges: [
    { id: 'app-search', from: 'app', to: 'search', kind: 'renders' },
    { id: 'app-show', from: 'app', to: 'show', kind: 'props' },
    { id: 'search-input', from: 'search', to: 'input', kind: 'renders' },
    { id: 'search-results', from: 'search', to: 'results', kind: 'renders' },
    { id: 'call', from: 'search', to: 'show', kind: 'calls' },
    { id: 'return', from: 'show', to: 'results', kind: 'returns' },
    { id: 'type', from: 'input', to: 'search', kind: 'event' },
  ],
  steps: [
    {
      id: 'app-runs', title: 'App hands over a function', caption: '`App` does not give `Search` finished elements. It gives it a function, `showResults`, that can make them later.',
      set: { app: { status: 'rendering' } }, flow: ['app-search', 'app-show'], code: code(22, 25), runs: ['App'],
    },
    {
      id: 'search-calls', title: 'Search calls the function', caption: '`Search` works out what matches, then calls `showResults` with the answer. With no search text, all three match.',
      set: { search: { status: 'rendering', value: 'text: (empty)' }, show: { status: 'active', value: 'gets 3 items' } }, flow: ['call'], code: code(5, 14), runs: ['Search', 'showResults'],
    },
    {
      id: 'results-appear', title: 'The function returns elements', caption: '`showResults` returns a `Results` element. `Search` places it on the page without knowing what it is.',
      set: { results: { status: 'rendering', value: 'shows 3 items' } }, flow: ['return', 'search-results', 'search-input'], code: code(16, 18), runs: ['Results'],
    },
    {
      id: 'typing', title: 'The user types “an”', caption: 'The search text is state inside `Search`, so only `Search` needs to know about it.',
      set: { input: { status: 'active', value: 'an' } }, flow: ['type'], code: code(10, 10),
    },
    {
      id: 'search-calls-again', title: 'Search calls it again', caption: '`Search` renders with the new text and calls the same function with one match. `App` is skipped, even though `App` wrote the function.',
      set: { app: skipped, search: { status: 'rendering', value: 'text: an' }, show: { status: 'active', value: 'gets 1 item' } }, flow: ['call'], code: code(7, 11), runs: ['Search', 'showResults'],
    },
    {
      id: 'new-results', title: 'New results appear', caption: '`Search` decided when to render and with what. `App` decided how it looks. Neither needs to change for the other.',
      set: { app: skipped, results: { status: 'rendering', value: 'shows Banana' } }, flow: ['return', 'search-results'], code: code(22, 25), runs: ['Results'],
    },
  ],
}
