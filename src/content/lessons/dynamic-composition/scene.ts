import type { Scene } from '@/engines/viz/scene-schema'

const code = (from: number, to: number) => ({ sample: 'page.tsx', lines: [from, to] as [number, number] })
const runs = (value: string) => ({ status: 'rendering', value }) as const
const rendering = { status: 'rendering' } as const

export const scene: Scene = {
  nodes: [
    { id: 'app', kind: 'component', label: 'App', shape: 'frame', at: [1.5, 0], about: 'Holds what the editors saved. In a real app this comes from a server.' },
    { id: 'blocks', kind: 'element', label: 'blocks', shape: 'circle', at: [0.1, 1.2], about: 'Plain data. Each block says what it is, and has no idea which component will show it.' },
    { id: 'page', kind: 'component', label: 'Page', shape: 'square', at: [1.5, 1.2], about: 'Goes through the blocks, and looks up a component for each. It does not know a single kind by name.' },
    { id: 'kinds', kind: 'state', label: 'kinds', shape: 'ring', at: [2.9, 1.2], about: 'The list of kinds. It is made once, outside of every component, and holds one component for each kind.' },
    { id: 'text', kind: 'component', label: 'Text', shape: 'triangle', at: [0.1, 2.6], about: 'The component for the kind “text”. Page found it in kinds.' },
    { id: 'quote', kind: 'component', label: 'Quote', shape: 'triangle', at: [1.5, 2.6], about: 'The component for the kind “quote”. Page found it in kinds.' },
    { id: 'fallback', kind: 'component', label: 'Fallback', shape: 'bar', at: [2.9, 2.6], about: 'What Page uses when a kind is not in the list. It keeps the rest of the page alive.' },
  ],
  edges: [
    { id: 'app-blocks', from: 'app', to: 'blocks', kind: 'props' },
    { id: 'blocks-page', from: 'blocks', to: 'page', kind: 'props' },
    { id: 'kinds-page', from: 'kinds', to: 'page', kind: 'returns' },
    { id: 'page-text', from: 'page', to: 'text', kind: 'renders' },
    { id: 'page-quote', from: 'page', to: 'quote', kind: 'renders' },
    { id: 'page-fallback', from: 'page', to: 'fallback', kind: 'renders' },
  ],
  steps: [
    {
      id: 'data', title: 'Data, and no components', caption: '`App` passes on what the editors saved: a text and a quote. These are names and words. Nothing here says which component to use.',
      set: { app: rendering, blocks: { status: 'active', value: 'text, quote' } },
      flow: ['app-blocks'], code: code(20, 23), runs: ['App'],
    },
    {
      id: 'look-up', title: 'Page looks them up', caption: 'For each block, `Page` takes the name in `kind` and finds a component in `kinds`. A component is a value, so an object can hold it.',
      set: { page: runs('2 blocks'), blocks: { status: 'active' }, kinds: { status: 'active', value: 'text, quote' } },
      flow: ['blocks-page', 'kinds-page'], code: code(13, 15), runs: ['Page'],
    },
    {
      id: 'show', title: 'The parts run', caption: 'What `Page` found is used as a tag. The fields of the block become its props, and from here on these are ordinary components.',
      set: { text: runs('first'), quote: runs('second') },
      flow: ['page-text', 'page-quote'], code: code(6, 7), runs: ['Text', 'Quote'],
    },
    {
      id: 'order', title: 'The editors change the order', caption: 'Only the data is different now. The `key` is the id of the block, so React **moves** both parts, and they keep their state.',
      set: { app: rendering, blocks: { status: 'active', value: 'quote, text' }, page: runs('2 blocks'), quote: runs('first'), text: runs('second') },
      flow: ['app-blocks', 'blocks-page', 'page-quote', 'page-text'], code: code(15, 15), runs: ['App', 'Page', 'Quote', 'Text'],
    },
    {
      id: 'unknown', title: 'A kind that nobody knows', caption: 'The editors’ tool is newer, and saves a “game”. It is not in `kinds`, so `Page` uses `Fallback`. **The rest of the page goes on.**',
      set: { app: rendering, blocks: { status: 'active', value: 'quote, text, game' }, page: runs('3 blocks'), kinds: { status: 'active' }, quote: rendering, text: rendering, fallback: runs('game') },
      flow: ['app-blocks', 'blocks-page', 'kinds-page', 'page-fallback'], code: code(14, 14), runs: ['App', 'Page', 'Quote', 'Text', 'Fallback'],
    },
  ],
}
