import type { Scene } from '@/engines/viz/scene-schema'

const code = (from: number, to: number) => ({ sample: 'board.tsx', lines: [from, to] as [number, number] })
const skipped = { status: 'skipped' } as const

export const scene: Scene = {
  nodes: [
    { id: 'app', kind: 'component', label: 'App', shape: 'frame', at: [1.15, 0], about: 'Your page. It decides what goes into the card by writing it between the tags.' },
    { id: 'card', kind: 'component', label: 'Card', shape: 'square', at: [0, 1], about: 'Owns the border, the title and the Pin button. It does not know what its content is.' },
    { id: 'children', kind: 'element', label: 'children', shape: 'circle', at: [2.3, 1], about: 'What App wrote between the tags. It is a description of a Members component, which has not run yet.' },
    { id: 'pin', kind: 'element', label: '<button>', shape: 'bar', at: [0, 2.2], about: 'The Pin button, drawn by Card.' },
    { id: 'members', kind: 'component', label: 'Members', shape: 'triangle', at: [1.4, 2.2], about: 'Chosen by App, and placed on the page by Card.' },
  ],
  edges: [
    { id: 'app-card', from: 'app', to: 'card', kind: 'renders' },
    { id: 'app-children', from: 'app', to: 'children', kind: 'returns' },
    { id: 'children-card', from: 'children', to: 'card', kind: 'props' },
    { id: 'card-pin', from: 'card', to: 'pin', kind: 'renders' },
    { id: 'card-members', from: 'card', to: 'members', kind: 'renders' },
    { id: 'click', from: 'pin', to: 'card', kind: 'event' },
  ],
  steps: [
    {
      id: 'app-runs', title: 'App writes the content', caption: '`App` puts `Members` between the tags of `Card`. That only describes what should be there. `Members` has not run yet.',
      set: { app: { status: 'rendering' }, children: { status: 'active', value: '<Members />' } }, flow: ['app-card', 'app-children'], code: code(19, 25), runs: ['App'],
    },
    {
      id: 'card-runs', title: 'Card receives it as a prop', caption: 'The content arrives in a prop called `children`. `Card` draws its border and title, and puts `children` in the place it chose.',
      set: { card: { status: 'rendering', value: 'pinned: no' }, children: { status: 'active' } }, flow: ['children-card', 'card-pin'], code: code(3, 12), runs: ['Card'],
    },
    {
      id: 'members-run', title: 'React runs the content', caption: 'Now that `Members` has a place on the page, React runs it. `Card` never needed to know its name.',
      set: { members: { status: 'rendering', value: 'shows 3 names' } }, flow: ['card-members'], code: code(14, 17), runs: ['Members'],
    },
    {
      id: 'click', title: 'The user clicks Pin', caption: 'Whether the card is pinned is state inside `Card`, so the click concerns only `Card`.',
      set: { pin: { status: 'active', value: 'clicked' } }, flow: ['click'], code: code(8, 8),
    },
    {
      id: 'card-again', title: 'Only Card runs again', caption: '`Card` draws a thicker border. `App` did not run, so `children` is exactly the same as before. React sees that, and skips `Members`.',
      set: { app: skipped, card: { status: 'rendering', value: 'pinned: yes' }, members: skipped }, code: code(4, 9), runs: ['Card'],
    },
  ],
}
