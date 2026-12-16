import type { Scene } from '@/engines/viz/scene-schema'

const code = (from: number, to: number) => ({ sample: 'tree.tsx', lines: [from, to] as [number, number] })
const runs = (value: string) => ({ status: 'rendering', value }) as const
const skipped = { status: 'skipped' } as const
const item = (id: string, at: [number, number], about: string) => ({ id, kind: 'component' as const, label: 'Item', shape: 'square' as const, at, about })

export const scene: Scene = {
  nodes: [
    { id: 'tree', kind: 'component', label: 'Tree', shape: 'frame', at: [2, 0], about: 'Starts the tree. It renders an Item for each entry at the top, and knows nothing about what is inside them.' },
    item('src', [1, 1.15], 'The folder src. It has children, so it has a button, and a state of its own: whether it is open.'),
    item('readme', [3, 1.15], 'The file readme.md. It has no children, so this branch ends here.'),
    item('pages', [0, 2.3], 'The folder pages. The same component as src, with another entry and another state.'),
    item('app', [2, 2.3], 'The file app.tsx. It has no children, so this branch ends here.'),
    item('blog', [-0.5, 3.45], 'The folder blog. There is a file in it, which has no Item until blog is opened.'),
    item('home', [0.9, 3.45], 'The file home.tsx. It has no children, so this branch ends here.'),
  ],
  edges: [
    { id: 'tree-src', from: 'tree', to: 'src', kind: 'renders' },
    { id: 'tree-readme', from: 'tree', to: 'readme', kind: 'renders' },
    { id: 'src-pages', from: 'src', to: 'pages', kind: 'renders' },
    { id: 'src-app', from: 'src', to: 'app', kind: 'renders' },
    { id: 'pages-blog', from: 'pages', to: 'blog', kind: 'renders' },
    { id: 'pages-home', from: 'pages', to: 'home', kind: 'renders' },
  ],
  steps: [
    {
      id: 'start', title: 'Two entries, two Items', caption: '`Tree` renders an `Item` for `src` and one for `readme.md`. `src` is closed, so nothing inside it has an `Item` yet.',
      set: {
        tree: { status: 'rendering' }, src: runs('src, closed'), readme: runs('readme.md'),
        pages: { value: 'pages, not made' }, app: { value: 'app.tsx, not made' }, blog: { value: 'blog, not made' }, home: { value: 'home.tsx, not made' },
      },
      flow: ['tree-src', 'tree-readme'], code: code(20, 22), runs: ['Tree', 'Item', 'Item'],
    },
    {
      id: 'open', title: 'The user opens src', caption: 'The `Item` of `src` runs again, and renders **an `Item` for each of its `children`**. `Tree` and `readme.md` are not part of this change.',
      set: { tree: skipped, readme: skipped, src: runs('src, open'), pages: runs('pages, closed'), app: runs('app.tsx') },
      flow: ['src-pages', 'src-app'], code: code(10, 15), runs: ['Item', 'Item', 'Item'],
    },
    {
      id: 'deeper', title: 'And then pages', caption: 'The same code runs one level further down. `home.tsx` has no `children`, so it returns a line of text and renders nothing more. This is **how every branch ends**.',
      set: { tree: skipped, src: skipped, readme: skipped, app: skipped, pages: runs('pages, open'), blog: runs('blog, closed'), home: runs('home.tsx') },
      flow: ['pages-blog', 'pages-home'], code: code(4, 6), runs: ['Item', 'Item', 'Item'],
    },
    {
      id: 'close', title: 'The user closes src', caption: 'Only the `Item` of `src` runs. It leaves its list out, and React removes everything below, however deep it goes.',
      set: {
        tree: skipped, readme: skipped, src: runs('src, closed'),
        pages: { value: 'pages, gone' }, app: { value: 'app.tsx, gone' }, blog: { value: 'blog, gone' }, home: { value: 'home.tsx, gone' },
      },
      code: code(11, 15), runs: ['Item'],
    },
    {
      id: 'again', title: 'And opens it again', caption: 'React makes new `Item`s for `pages` and `app.tsx`. `pages` was open before, but that was state of the `Item` that has gone. The new one **starts closed**.',
      set: { tree: skipped, readme: skipped, src: runs('src, open'), pages: runs('pages, closed'), app: runs('app.tsx') },
      flow: ['src-pages', 'src-app'], code: code(5, 5), runs: ['Item', 'Item', 'Item'],
    },
  ],
}
