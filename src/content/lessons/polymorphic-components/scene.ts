import type { Scene } from '@/engines/viz/scene-schema'

const code = (from: number, to: number) => ({ sample: 'button.tsx', lines: [from, to] as [number, number] })
const rendering = { status: 'rendering' } as const

export const scene: Scene = {
  nodes: [
    { id: 'app', kind: 'component', label: 'App', shape: 'frame', at: [1.5, 0], about: 'The page. It knows what a click should do, so it knows which element is right.' },
    { id: 'as', kind: 'element', label: 'as', shape: 'circle', at: [0.2, 1.2], about: 'The element or component that the page chooses. When it is left out, Button uses a button.' },
    { id: 'rest', kind: 'element', label: 'rest', shape: 'triangle', at: [2.8, 1.2], about: 'Every prop that Button does not know. They are meant for the element that the page has chosen.' },
    { id: 'button', kind: 'component', label: 'Button', shape: 'square', at: [1.5, 2.4], about: 'Owns the look. It never asks which element it is, and has no code for a link.' },
    { id: 'link', kind: 'component', label: 'Link', at: [0.2, 3.6], about: 'The link of the router. The page chose it, and Button only passes on what it was given.' },
    { id: 'page', kind: 'element', label: 'on the page', at: [2.8, 3.6], about: 'The element that the browser gets. The keyboard and screen readers know only this one.' },
  ],
  edges: [
    { id: 'app-as', from: 'app', to: 'as', kind: 'props' },
    { id: 'app-rest', from: 'app', to: 'rest', kind: 'props' },
    { id: 'as-button', from: 'as', to: 'button', kind: 'props' },
    { id: 'rest-button', from: 'rest', to: 'button', kind: 'props' },
    { id: 'button-link', from: 'button', to: 'link', kind: 'renders' },
    { id: 'button-page', from: 'button', to: 'page', kind: 'renders' },
    { id: 'link-page', from: 'link', to: 'page', kind: 'renders' },
  ],
  steps: [
    {
      id: 'write', title: 'App chooses a Link', caption: '`App` writes a `Button`, and says with `as` what it should be. The address `to` is not a prop of `Button`. It belongs to the `Link`.',
      set: { app: rendering, as: { status: 'active', value: 'Link' }, rest: { status: 'active', value: 'to, children' } },
      flow: ['app-as', 'app-rest'], code: code(28, 28), runs: ['App'],
    },
    {
      id: 'split', title: 'Button takes what it knows', caption: '`Button` keeps `as` and `tone`. It makes a look from the tone, and collects everything else in `rest`, without asking what it is for.',
      set: { button: { status: 'rendering', value: 'tone: loud' }, as: { status: 'active' }, rest: { status: 'active' } },
      flow: ['as-button', 'rest-button'], code: code(11, 12), runs: ['Button'],
    },
    {
      id: 'hand-over', title: 'And hands over the rest', caption: 'The look and `rest` go to the chosen `Link`, which makes an `<a>` with a real address. People can copy it, or open it in a new tab.',
      set: { link: { status: 'rendering', value: '#/concerts/12' }, page: { status: 'active', value: '<a>' } },
      flow: ['button-link', 'link-page'], code: code(13, 19), runs: ['Link'],
    },
    {
      id: 'sold-out', title: 'The concert is sold out', caption: 'Now there is nothing to open. `App` leaves `as` out, so the same `Button` uses a `<button>`. `disabled` is in `rest`, and a button knows what to do with it.',
      set: { app: rendering, as: { status: 'active', value: 'left out' }, rest: { status: 'active', value: 'disabled, children' }, button: { status: 'rendering', value: 'tone: quiet' }, link: { value: 'gone' }, page: { value: '' } },
      flow: ['app-as', 'app-rest', 'as-button', 'rest-button'], code: code(27, 27), runs: ['App', 'Button'],
    },
    {
      id: 'new-element', title: 'A new element', caption: 'React cannot turn an `<a>` into a `<button>`. It removes the link and everything in it, and makes a button. **Focus and typed text do not survive this.**',
      set: { page: { status: 'active', value: '<button>' } },
      flow: ['button-page'], code: code(13, 13),
    },
  ],
}
