import type { Scene } from '@/engines/viz/scene-schema'

const code = (sample: string) => (from: number, to: number) => ({ sample, lines: [from, to] as [number, number] })
const page = code('desk-page.tsx'), picker = code('theme-picker.tsx'), parts = code('desk-parts.tsx'), css = code('tokens.ts')

export const scene: Scene = {
  nodes: [
    { id: 'page', kind: 'component', label: 'DeskPage', shape: 'frame', at: [1.4, 0], about: 'Contains all the parts, and puts the CSS on the page. It knows nothing about the theme.' },
    { id: 'picker', kind: 'component', label: 'ThemePicker', shape: 'square', at: [0, 1.1], about: 'Keeps the choice in its state. It is the only component that knows it.' },
    { id: 'html', kind: 'element', label: '<html>', at: [1.4, 1.1], about: 'The element around the whole page. Its data-theme counts for everything inside it, and so for a menu in the body too.' },
    { id: 'tokens', kind: 'state', label: 'tokens', shape: 'ring', at: [2.8, 1.1], about: 'The names, with two values each. color-scheme decides which one counts.' },
    { id: 'panel', kind: 'component', label: 'ShowPanel', shape: 'circle', at: [0, 2.3], about: 'Its CSS has names only, such as var(--page).' },
    { id: 'menu', kind: 'component', label: 'LampMenu', shape: 'triangle', at: [1.4, 2.3], about: 'Its menu goes through a portal into the body.' },
    { id: 'foyer', kind: 'component', label: 'FoyerScreen', shape: 'bar', at: [2.8, 2.3], about: 'Shows what the visitors see outside. It has a data-theme of its own.' },
  ],
  edges: [
    { id: 'page-picker', from: 'page', to: 'picker', kind: 'renders' },
    { id: 'picker-html', from: 'picker', to: 'html', kind: 'calls' },
    { id: 'html-tokens', from: 'html', to: 'tokens', kind: 'returns' },
    { id: 'tokens-panel', from: 'tokens', to: 'panel', kind: 'returns' },
    { id: 'tokens-menu', from: 'tokens', to: 'menu', kind: 'returns' },
    { id: 'tokens-foyer', from: 'tokens', to: 'foyer', kind: 'returns' },
  ],
  steps: [
    {
      id: 'start', title: 'No choice yet', caption: '`ThemePicker` writes “system”. No rule has that name, so the computer decides. This one is light.',
      set: { page: { status: 'rendering' }, picker: { status: 'rendering', value: 'system' }, html: { status: 'active', value: 'theme: system' }, tokens: { value: 'page: white' }, panel: { status: 'rendering', value: 'white' }, menu: { status: 'rendering', value: 'closed' }, foyer: { status: 'rendering', value: 'white' } },
      flow: ['page-picker', 'picker-html'], code: page(8, 15), runs: ['DeskPage', 'ThemePicker', 'LampMenu', 'ShowPanel', 'FoyerScreen'],
    },
    {
      id: 'lamps', title: 'The lamps are open', caption: '`createPortal` puts the menu into the body. There it stands outside of all other parts, but still inside `<html>`.',
      set: { menu: { status: 'rendering', value: 'open, white' } },
      flow: ['tokens-menu'], code: parts(23, 28), runs: ['LampMenu'],
    },
    {
      id: 'choose', title: 'The show begins', caption: 'The operator chooses Dark. The state of `ThemePicker` changes, and React runs this one component.',
      set: { picker: { status: 'rendering', value: 'dark' } },
      code: picker(17, 18), runs: ['ThemePicker'],
    },
    {
      id: 'write', title: 'One attribute changes', caption: 'The Effect writes “dark” on `<html>`. With that, the work of React is done.',
      set: { picker: { status: 'active' }, html: { status: 'active', value: 'theme: dark' } },
      flow: ['picker-html'], code: picker(8, 10),
    },
    {
      id: 'second', title: 'The other value counts', caption: 'A rule makes the `color-scheme` of the page dark. So `light-dark()` gives its second colour, for every name at once.',
      set: { html: { status: 'active' }, tokens: { status: 'active', value: 'page: black' } },
      flow: ['html-tokens'], code: css(5, 12),
    },
    {
      id: 'follow', title: 'New colours, and nothing runs', caption: '`ShowPanel` and the open menu are dark. The browser has painted them again. React has not run them.',
      set: { tokens: { status: 'active' }, panel: { status: 'active', value: 'black' }, menu: { status: 'active', value: 'open, black' } },
      flow: ['tokens-panel', 'tokens-menu'], code: css(13, 13),
    },
    {
      id: 'foyer', title: 'The foyer stays light', caption: '`FoyerScreen` says “light” for itself. Inside it, the first colours count, whatever the page has.',
      set: { tokens: { status: 'active' }, foyer: { status: 'active' } },
      flow: ['tokens-foyer'], code: parts(35, 35),
    },
  ],
}
