import type { Scene } from '@/engines/viz/scene-schema'

const lines = (sample: string, from: number, to: number) => ({ sample, lines: [from, to] as [number, number] })

export const scene: Scene = {
  nodes: [
    { id: 'crossword', kind: 'component', label: 'Crossword', shape: 'frame', at: [1.6, 0], about: 'The puzzle on the page. It shows the answers, and says so when they cannot be saved.' },
    { id: 'hook', kind: 'function', label: 'usePuzzle', shape: 'square', at: [1.6, 1.3], about: 'Keeps the answers in state, and decides when they are saved: after a pause, and when the page is hidden.' },
    { id: 'answers', kind: 'state', label: 'answers', shape: 'ring', at: [0, 1.3], about: 'What the page shows now. It is gone when the page is closed.' },
    { id: 'write', kind: 'function', label: 'writeSave', shape: 'triangle', at: [3.2, 1.3], about: 'Adds the changes to what is saved, with the version. It says whether that worked.' },
    { id: 'read', kind: 'function', label: 'readSave', shape: 'circle', at: [0, 2.6], about: 'Reads what is saved, whatever it is, and always returns answers the page can show.' },
    { id: 'storage', kind: 'element', label: 'storage', shape: 'bar', at: [3.2, 2.6], about: 'The browser’s localStorage: text under a key, for this browser. It stays when the page is closed.' },
  ],
  edges: [
    { id: 'use', from: 'crossword', to: 'hook', kind: 'calls' },
    { id: 'set', from: 'hook', to: 'answers', kind: 'returns' },
    { id: 'save', from: 'hook', to: 'write', kind: 'calls' },
    { id: 'put', from: 'write', to: 'storage', kind: 'calls' },
    { id: 'get', from: 'storage', to: 'read', kind: 'returns' },
    { id: 'start', from: 'read', to: 'answers', kind: 'returns' },
  ],
  steps: [
    {
      id: 'type', title: 'Typed', caption: 'Somebody types DAY. The page shows each letter at once. Nothing is saved yet: `usePuzzle` waits for a pause.',
      set: { crossword: { status: 'rendering' }, hook: { status: 'active', value: 'waiting' }, answers: { status: 'active', value: 'DAY' }, storage: { value: '(nothing)' } },
      flow: ['set'], code: lines('use-puzzle.ts', 21, 26),
    },
    {
      id: 'save', title: 'Saved', caption: 'Half a second later, `writeSave` writes once, with the version of the shape. The page does not have to render for it.',
      set: { hook: { value: 'saved' }, write: { status: 'active' }, storage: { status: 'active', value: 'version 2: DAY' } },
      flow: ['save', 'put'], code: lines('save.ts', 28, 36),
    },
    {
      id: 'open', title: 'The next day', caption: 'The app opens again, with an empty state. Before the first render is done, `readSave` has read DAY.',
      set: { crossword: { status: 'rendering' }, read: { status: 'active', value: 'version 2' }, answers: { status: 'active', value: 'DAY' } },
      flow: ['get', 'start'], code: lines('use-puzzle.ts', 8, 8),
    },
    {
      id: 'old', title: 'A save from an older app', caption: 'Somebody was away for a month. Their save is a list, the first version. `readSave` turns it into the new shape, and nothing is lost.',
      set: { storage: { value: 'a list: DAY, PEN' }, read: { status: 'active', value: 'version 1' }, answers: { status: 'active', value: 'DAY, PEN' } },
      flow: ['get', 'start'], code: lines('save.ts', 12, 13),
    },
    {
      id: 'broken', title: 'Something else', caption: 'The text is broken, or was never a save. `readSave` does not trust it, and returns no answers. The puzzle opens, and is empty.',
      set: { storage: { value: '{oops' }, read: { status: 'active', value: 'not a save' }, answers: { status: 'active', value: '(empty)' } },
      flow: ['get', 'start'], code: lines('save.ts', 19, 25),
    },
    {
      id: 'full', title: 'A storage that refuses', caption: 'The storage is full. `writeSave` catches the error and says no. The letters stay on the page, which says “Not saved”.',
      set: { crossword: { status: 'rendering', value: 'Not saved' }, write: { status: 'active', value: 'refused' }, answers: { value: 'ICE' }, storage: { value: 'full' } },
      flow: ['save', 'put'], code: lines('use-puzzle.ts', 13, 19),
    },
  ],
}
