import type { Scene } from '@/engines/viz/scene-schema'

const page = (from: number, to: number) => ({ sample: 'laundry-page.tsx', lines: [from, to] as [number, number] })
const join = (from: number, to: number) => ({ sample: 'button-class.ts', lines: [from, to] as [number, number] })

export const scene: Scene = {
  nodes: [
    { id: 'page', kind: 'component', label: 'LaundryPage', shape: 'frame', at: [1.4, 0], about: 'Chooses from the answers. It knows no class of the button.' },
    { id: 'tone', kind: 'state', label: 'tone', shape: 'circle', at: [0, 1.2], about: 'A prop. It answers one question: what does this button do to the machine?' },
    { id: 'size', kind: 'state', label: 'size', shape: 'triangle', at: [2.8, 1.2], about: 'A prop for another question. Any size goes with any tone.' },
    { id: 'button', kind: 'component', label: 'Button', shape: 'square', at: [1.4, 1.2], about: 'Takes the choices out of its props, and hands everything else to the element.' },
    { id: 'class', kind: 'function', label: 'buttonClass', shape: 'bar', at: [1.4, 2.4], about: 'Turns the choices into one className. It is a plain function, so a link can use it too.' },
    { id: 'looks', kind: 'state', label: 'looks', shape: 'ring', at: [0, 2.4], about: 'The table. For every answer, it has the class. It never changes while the app runs.' },
    { id: 'element', kind: 'element', label: '<button>', at: [1.4, 3.6], about: 'What the browser gets. Of tone and size, only the classes are left.' },
  ],
  edges: [
    { id: 'page-tone', from: 'page', to: 'tone', kind: 'props' },
    { id: 'page-size', from: 'page', to: 'size', kind: 'props' },
    { id: 'tone-button', from: 'tone', to: 'button', kind: 'props' },
    { id: 'size-button', from: 'size', to: 'button', kind: 'props' },
    { id: 'button-class', from: 'button', to: 'class', kind: 'calls' },
    { id: 'looks-class', from: 'looks', to: 'class', kind: 'returns' },
    { id: 'class-element', from: 'class', to: 'element', kind: 'props' },
  ],
  steps: [
    {
      id: 'ask', title: 'The page chooses', caption: 'Machine 4 is washing. `LaundryPage` asks for a small button that stops something: `tone` is danger, and `size` is small.',
      set: { page: { status: 'rendering', value: 'washing' }, tone: { status: 'active', value: 'danger' }, size: { status: 'active', value: 'small' }, button: { status: 'rendering', value: 'Stop' }, class: { value: 'not asked yet' }, looks: { value: '5 classes' }, element: { value: 'no class yet' } },
      flow: ['page-tone', 'page-size', 'tone-button', 'size-button'], code: page(13, 14), runs: ['LaundryPage', 'Button'],
    },
    {
      id: 'look-up', title: 'The table has the classes', caption: '`buttonClass` looks up each answer in `looks`. Danger is one class, and small is another.',
      set: { button: { status: 'active' }, class: { status: 'active', value: '2 answers' }, looks: { status: 'active' } },
      flow: ['button-class', 'looks-class'], code: join(14, 14),
    },
    {
      id: 'together', title: 'A rule for two answers', caption: 'A small button is easy to hit by mistake, and this one stops a machine. The two answers together add a third class.',
      set: { tone: { status: 'active' }, size: { status: 'active' }, class: { status: 'active', value: '+ stands-apart' } },
      code: join(13, 13),
    },
    {
      id: 'page-class', title: 'The page adds its own', caption: 'The page has said where the button goes: below the text. Its class is added, and takes nothing away.',
      set: { page: { status: 'active' }, class: { status: 'active', value: '+ below' }, element: { status: 'active', value: '5 classes' } },
      flow: ['class-element'], code: join(14, 15),
    },
    {
      id: 'stop', title: 'The machine is stopped', caption: 'Now `LaundryPage` asks for the main tone, and says nothing about the size.',
      set: { page: { status: 'rendering', value: 'ready' }, tone: { status: 'active', value: 'main' }, size: { value: 'not given' }, button: { status: 'rendering', value: 'Start' } },
      flow: ['page-tone', 'tone-button'], code: page(15, 15), runs: ['LaundryPage', 'Button'],
    },
    {
      id: 'default', title: 'The default fills the gap', caption: 'A `size` that is not given counts as medium. No rule for two answers fits, and the page adds no class.',
      set: { class: { status: 'active', value: 'main, medium' }, looks: { status: 'active' }, element: { status: 'active', value: '3 classes' } },
      flow: ['button-class', 'looks-class', 'class-element'], code: join(12, 12),
    },
  ],
}
