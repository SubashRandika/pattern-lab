import type { Scene } from '@/engines/viz/scene-schema'

const shared = (from: number, to: number) => ({ sample: 'shared.tsx', lines: [from, to] as [number, number] })
const pages = (from: number, to: number) => ({ sample: 'pages.tsx', lines: [from, to] as [number, number] })
const rendering = { status: 'rendering' } as const
const active = { status: 'active' } as const

export const scene: Scene = {
  nodes: [
    { id: 'page', kind: 'component', label: 'Collection', shape: 'frame', at: [1.6, 0], about: 'The museum’s collection. It shows the grid, or the page of the object that is open.' },
    { id: 'start', kind: 'function', label: 'startTransition', shape: 'bar', at: [0, 1.3], about: 'Marks the update as a transition. Only updates in a transition, a deferred value catching up, or a Suspense boundary showing its content can animate.' },
    { id: 'vt', kind: 'component', label: 'ViewTransition', shape: 'square', at: [1.6, 1.3], about: 'Marks what takes part in a view transition. Here one wraps each picture, in the grid and on the page.' },
    { id: 'name', kind: 'state', label: 'picture-2', shape: 'ring', at: [3.2, 1.3], about: 'The `name` of the tea bowl’s picture. The card and the page give it the same name, so the browser moves one into the other.' },
    { id: 'object', kind: 'component', label: 'ObjectPage', shape: 'circle', at: [1.6, 2.6], about: 'The page of one object, with its large picture.' },
    { id: 'browser', kind: 'function', label: 'Browser', at: [3.2, 0], about: 'The browser’s View Transition API. It takes a picture of the page before and after the change, and animates between the two.' },
  ],
  edges: [
    { id: 'mark', from: 'page', to: 'start', kind: 'calls' },
    { id: 'wrap', from: 'page', to: 'vt', kind: 'renders' },
    { id: 'show', from: 'vt', to: 'object', kind: 'renders' },
    { id: 'give', from: 'vt', to: 'name', kind: 'returns' },
    { id: 'ask', from: 'page', to: 'browser', kind: 'calls' },
    { id: 'back', from: 'browser', to: 'page', kind: 'event' },
  ],
  steps: [
    {
      id: 'click', title: 'The click', caption: 'The visitor clicks “Tea bowl”. `open` sets the state in `startTransition`. React renders the object’s page, but changes nothing on screen yet.',
      set: { page: rendering, start: active, object: rendering },
      flow: ['mark', 'show'], code: shared(8, 10), runs: ['Collection', 'ObjectPage', 'Picture'],
    },
    {
      id: 'names', title: 'Names', caption: 'Before changing the page, React names the parts that take part: the card’s picture gets `picture-2`, because the new page has a picture with that name too.',
      set: { vt: active, name: { status: 'active', value: 'on the card' } },
      flow: ['give'], code: pages(14, 14),
    },
    {
      id: 'old', title: 'The old picture', caption: 'React asks the browser to start a view transition. The browser takes a picture of the page as it is: the grid, and the card’s picture on its own.',
      set: { browser: { status: 'active', value: 'old picture' } },
      flow: ['ask'],
    },
    {
      id: 'update', title: 'The update', caption: 'The browser calls React back, and React changes the page: the grid goes, the object’s page comes, and its large picture gets the name `picture-2`.',
      set: { object: active, vt: active, name: { status: 'active', value: 'on the page' }, browser: { status: 'active', value: 'calls back' } },
      flow: ['back', 'give'], code: pages(31, 31),
    },
    {
      id: 'animate', title: 'The animation', caption: 'The browser takes the new picture and animates: the page fades over, and `picture-2` moves and grows from the card to its place. Then the names are gone.',
      set: { browser: { status: 'active', value: 'animating' }, name: { value: '(none)' } },
    },
    {
      id: 'plain', title: 'Without a transition', caption: 'The same click, with the state set directly: React renders and changes the page at once. No names, no pictures, no animation.',
      set: { page: rendering, object: rendering, start: { status: 'skipped' }, browser: { status: 'skipped', value: 'not asked' } },
      flow: ['show'], code: { sample: 'collection-1.tsx', lines: [10, 11] }, runs: ['Collection', 'ObjectPage', 'Picture'],
    },
  ],
}
