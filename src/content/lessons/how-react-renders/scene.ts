import type { Scene } from '@/engines/viz/scene-schema'

const code = (from: number, to: number) => ({ sample: 'search-page.tsx', lines: [from, to] as [number, number] })
const rendering = { status: 'rendering' } as const

export const scene: Scene = {
  nodes: [
    { id: 'app', kind: 'component', label: 'App', shape: 'frame', at: [1.5, 0], about: 'The top of the tree. It has no state, so after the first time nothing makes it run again.' },
    { id: 'search', kind: 'component', label: 'Search', shape: 'square', at: [1.5, 1], about: 'Holds the text that the user typed. A change of that text starts here.' },
    { id: 'text', kind: 'state', label: 'text', shape: 'ring', at: [3, 1], about: 'State of Search. Setting it is what makes React render again.' },
    { id: 'field', kind: 'component', label: 'Field', shape: 'bar', at: [0, 2.2], about: 'Shows the text box. It gets the text as a prop.' },
    { id: 'results', kind: 'component', label: 'Results', shape: 'circle', at: [1.5, 2.2], about: 'Shows the fruits that match the text.' },
    { id: 'help', kind: 'component', label: 'Help', shape: 'triangle', at: [3, 2.2], about: 'Always returns the same sentence. It uses no props and no state.' },
    { id: 'screen', kind: 'element', label: 'Screen', at: [1.5, 3.4], about: 'The elements that the browser shows. Only React’s last step, the commit, touches them.' },
  ],
  edges: [
    { id: 'app-search', from: 'app', to: 'search', kind: 'renders' },
    { id: 'search-field', from: 'search', to: 'field', kind: 'renders' },
    { id: 'search-results', from: 'search', to: 'results', kind: 'renders' },
    { id: 'search-help', from: 'search', to: 'help', kind: 'renders' },
    { id: 'state', from: 'text', to: 'search', kind: 'returns' },
    { id: 'field-screen', from: 'field', to: 'screen', kind: 'returns' },
    { id: 'results-screen', from: 'results', to: 'screen', kind: 'returns' },
    { id: 'help-screen', from: 'help', to: 'screen', kind: 'returns' },
    { id: 'typing', from: 'field', to: 'search', kind: 'event' },
  ],
  steps: [
    {
      id: 'first', title: 'The first render', caption: 'React calls `App`, then `Search`, then what `Search` returned, from top to bottom. Each one answers with a description. **Nothing is on the screen yet.**',
      set: { app: rendering, search: rendering, text: { value: '(empty)' }, field: rendering, results: { status: 'rendering', value: '3 fruits' }, help: rendering, screen: { value: 'empty' } },
      flow: ['app-search', 'state', 'search-field', 'search-results', 'search-help'], code: code(16, 29), runs: ['App', 'Search', 'Field', 'Results', 'Help'],
    },
    {
      id: 'first-commit', title: 'The first commit', caption: 'Now React has the whole description. It creates the elements and puts them on the screen in one go.',
      set: { screen: { status: 'active', value: 'field, 3 fruits, help' } }, flow: ['field-screen', 'results-screen', 'help-screen'],
    },
    {
      id: 'trigger', title: 'The user types “b”', caption: '`Field` calls `setText`. That is the trigger: React now knows that `Search` has to run again. The screen has not changed.',
      set: { field: { status: 'active' }, text: { status: 'active', value: 'b' } }, flow: ['typing'], code: code(3, 5),
    },
    {
      id: 'again', title: 'Render: everything below Search', caption: 'React calls `Search`, and then **all** components inside it. `Help` runs too, although nothing it uses has changed. `App` is above `Search`, so it is left alone.',
      set: { app: { status: 'skipped' }, search: rendering, field: rendering, results: { status: 'rendering', value: '1 fruit' }, help: rendering },
      flow: ['state', 'search-field', 'search-results', 'search-help'], code: code(16, 25), runs: ['Search', 'Field', 'Results', 'Help'],
    },
    {
      id: 'commit', title: 'Commit: only what is different', caption: 'React compares the new description with the last one. Two fruits are gone, so it removes those two. `Help` gave the same answer, so its sentence on the screen is **not touched**.',
      set: { screen: { status: 'active', value: 'field, 1 fruit, help' } }, flow: ['results-screen'], code: code(7, 10),
    },
  ],
}
