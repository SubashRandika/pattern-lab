import type { Scene } from '@/engines/viz/scene-schema'

const code = (from: number, to: number) => ({ sample: 'tree.tsx', lines: [from, to] as [number, number] })
const runs = (value: string) => ({ status: 'rendering', value }) as const
const skipped = { status: 'skipped' } as const
/** Every part but Tree is an Item. Each has the name of its entry, so that they can be told apart. */
const item = (label: string, at: [number, number], about: string) => ({ id: label, kind: 'component' as const, label, shape: 'square' as const, at, about })

export const scene: Scene = {
  nodes: [
    { id: 'tree', kind: 'component', label: 'Tree', shape: 'frame', at: [2, 0], about: 'Starts the tree. It renders an Item for each entry at the top, and knows nothing about what is inside them.' },
    item('src', [1, 1.15], 'The Item of a folder. It has children, so it has a button, and a state of its own: whether it is open.'),
    item('readme.md', [3, 1.15], 'The Item of a file. It has no children, so this branch ends here.'),
    item('pages', [0, 2.3], 'The Item of a folder in src. It is the same component as src, with another entry and another state.'),
    item('app.tsx', [2, 2.3], 'The Item of a file in src. It has no children, so this branch ends here.'),
    item('blog', [-0.5, 3.45], 'The Item of a folder in pages. The file in it has no Item until blog is opened.'),
    item('home.tsx', [0.9, 3.45], 'The Item of a file in pages. It has no children, so this branch ends here.'),
  ],
  edges: [
    { id: 'tree-src', from: 'tree', to: 'src', kind: 'renders' },
    { id: 'tree-readme', from: 'tree', to: 'readme.md', kind: 'renders' },
    { id: 'src-pages', from: 'src', to: 'pages', kind: 'renders' },
    { id: 'src-app', from: 'src', to: 'app.tsx', kind: 'renders' },
    { id: 'pages-blog', from: 'pages', to: 'blog', kind: 'renders' },
    { id: 'pages-home', from: 'pages', to: 'home.tsx', kind: 'renders' },
  ],
  steps: [
    {
      id: 'start', title: 'Two entries', caption: '`Tree` renders an `Item` for `src` and one for `readme.md`. `src` is closed, so nothing inside it has an `Item` yet.',
      set: {
        tree: { status: 'rendering' }, src: runs('closed'), 'readme.md': runs('a file'),
        pages: { value: 'not made' }, 'app.tsx': { value: 'not made' }, blog: { value: 'not made' }, 'home.tsx': { value: 'not made' },
      },
      flow: ['tree-src', 'tree-readme'], code: code(20, 22), runs: ['Tree', 'Item', 'Item'],
    },
    {
      id: 'open', title: 'src is opened', caption: '`src` runs again, and renders **an `Item` for each of its `children`**. `Tree` and `readme.md` are not part of this change.',
      set: { tree: skipped, 'readme.md': skipped, src: runs('open'), pages: runs('closed'), 'app.tsx': runs('a file') },
      flow: ['src-pages', 'src-app'], code: code(10, 15), runs: ['Item', 'Item', 'Item'],
    },
    {
      id: 'deeper', title: 'And then pages', caption: 'The same code runs one level further down. `home.tsx` has no `children`, so it renders nothing more. This is **how every branch ends**.',
      set: { tree: skipped, src: skipped, 'readme.md': skipped, 'app.tsx': skipped, pages: runs('open'), blog: runs('closed'), 'home.tsx': runs('a file') },
      flow: ['pages-blog', 'pages-home'], code: code(4, 6), runs: ['Item', 'Item', 'Item'],
    },
    {
      id: 'close', title: 'src is closed', caption: 'Only `src` runs. It leaves its list out, and React removes everything below it, however deep it goes.',
      set: {
        tree: skipped, 'readme.md': skipped, src: runs('closed'),
        pages: { value: 'gone' }, 'app.tsx': { value: 'gone' }, blog: { value: 'gone' }, 'home.tsx': { value: 'gone' },
      },
      code: code(11, 15), runs: ['Item'],
    },
    {
      id: 'again', title: 'And opened again', caption: '`pages` was open before, but that was state of an `Item` that has gone. React makes a new one, and it **starts closed**.',
      set: { tree: skipped, 'readme.md': skipped, src: runs('open'), pages: runs('closed'), 'app.tsx': runs('a file') },
      flow: ['src-pages', 'src-app'], code: code(5, 5), runs: ['Item', 'Item', 'Item'],
    },
  ],
}
