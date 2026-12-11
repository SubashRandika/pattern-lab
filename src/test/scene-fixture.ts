import type { Scene } from '@/engines/viz/scene-schema'

export const fixtureScene: Scene = {
  nodes: [
    { id: 'a', kind: 'component', label: 'Parent', at: [0, 0], about: 'About the parent.' },
    { id: 'b', kind: 'component', label: 'Child', at: [0, 1], about: 'About the child.' },
    { id: 'c', kind: 'state', label: 'State', at: [1, 1], about: 'About the state.' },
  ],
  edges: [
    { id: 'ab', from: 'a', to: 'b', kind: 'renders' },
    { id: 'ba', from: 'b', to: 'a', kind: 'event' },
    { id: 'bc', from: 'b', to: 'c', kind: 'context' },
  ],
  steps: [
    { id: 'one', title: 'One', caption: 'First caption.', set: { a: { status: 'rendering', value: 'x = 1' } }, flow: ['ab'], runs: ['Parent', 'Child'], code: { sample: 'a.tsx', lines: [2, 3] } },
    { id: 'two', title: 'Two', caption: 'Second caption.', set: { b: { status: 'skipped' } } },
    { id: 'three', title: 'Three', caption: 'Third caption.', set: { a: { value: 'x = 2' } }, flow: ['ba'] },
  ],
}
