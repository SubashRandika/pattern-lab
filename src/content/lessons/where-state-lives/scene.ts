import type { Scene } from '@/engines/viz/scene-schema'

const code = (from: number, to: number) => ({ sample: 'recipes.tsx', lines: [from, to] as [number, number] })
const rendering = { status: 'rendering' } as const
const skipped = { status: 'skipped' } as const

export const scene: Scene = {
  nodes: [
    { id: 'page', kind: 'component', label: 'Page', shape: 'square', at: [1.2, 0], about: 'The closest component that contains both List and Details. That makes it the right owner for what both of them need.' },
    { id: 'chosen', kind: 'state', label: 'chosen', shape: 'ring', at: [2.8, 0], about: 'The name of the chosen recipe. It exists once, in Page.' },
    { id: 'list', kind: 'component', label: 'List', shape: 'circle', at: [0.3, 1.3], about: 'Shows the recipes and marks the chosen one. It asks Page when somebody chooses another.' },
    { id: 'details', kind: 'component', label: 'Details', shape: 'triangle', at: [2.2, 1.3], about: 'Shows the chosen recipe. It cannot see List, and does not need to.' },
    { id: 'text', kind: 'state', label: 'text', at: [0.3, 2.6], about: 'What somebody typed into the search field. Only List uses it, so it lives in List.' },
  ],
  edges: [
    { id: 'owns', from: 'chosen', to: 'page', kind: 'returns' },
    { id: 'down-list', from: 'page', to: 'list', kind: 'props' },
    { id: 'down-details', from: 'page', to: 'details', kind: 'props' },
    { id: 'up', from: 'list', to: 'page', kind: 'event' },
    { id: 'local', from: 'text', to: 'list', kind: 'returns' },
  ],
  steps: [
    {
      id: 'first', title: 'One owner for each value', caption: '`Page` owns `chosen`, because both `List` and `Details` need it. The search text stays in `List`, because nobody else does.',
      set: { page: rendering, list: { status: 'rendering', value: '3 recipes' }, details: { status: 'rendering', value: 'nothing chosen' }, chosen: { status: 'active', value: '(empty)' }, text: { status: 'active', value: '(empty)' } },
      flow: ['owns', 'down-list', 'down-details', 'local'], code: code(21, 29), runs: ['Page', 'List', 'Details'],
    },
    {
      id: 'type', title: 'The user searches for “b”', caption: 'The text belongs to `List`, so only `List` runs. `Page` and `Details` are left in peace, and do not even know that there is a search.',
      set: { page: skipped, details: skipped, list: { status: 'rendering', value: '1 recipe' }, text: { status: 'active', value: 'b' } }, flow: ['local'], code: code(6, 7), runs: ['List'],
    },
    {
      id: 'ask', title: 'The user chooses Bread', caption: '`List` does not keep the choice. It calls `onChoose`, and the request goes **up** to the owner.',
      set: { list: { status: 'active', value: '1 recipe' } }, flow: ['up'], code: code(11, 11),
    },
    {
      id: 'agree', title: 'The answer comes down', caption: '`Page` stores the name and runs again. The new value goes **down** to both. They show the same recipe, because there is only one value to show.',
      set: { page: rendering, chosen: { status: 'active', value: 'Bread' }, list: { status: 'rendering', value: 'Bread is marked' }, details: { status: 'rendering', value: 'takes 90 minutes' } },
      flow: ['owns', 'down-list', 'down-details'], code: code(22, 26), runs: ['Page', 'List', 'Details'],
    },
  ],
}
