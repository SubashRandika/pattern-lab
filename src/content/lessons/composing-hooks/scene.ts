import type { Scene } from '@/engines/viz/scene-schema'

const planner = (from: number, to: number) => ({ sample: 'use-planner.tsx', lines: [from, to] as [number, number] })
const autosave = (from: number, to: number) => ({ sample: 'use-autosave.ts', lines: [from, to] as [number, number] })

export const scene: Scene = {
  nodes: [
    { id: 'page', kind: 'component', label: 'GardenPlanner', shape: 'frame', at: [1, 0], about: 'The page. It calls usePlanner, and shows what comes back. The state of every hook below belongs to it.' },
    { id: 'planner', kind: 'function', label: 'usePlanner', shape: 'square', at: [1, 1], about: 'Calls the three hooks in order, and hands what one returns to the next. It keeps nothing of its own.' },
    { id: 'history', kind: 'function', label: 'useHistory', shape: 'circle', at: [-0.15, 2], about: 'Owns the plants, and the steps back and forward. Its functions never change, because they only dispatch.' },
    { id: 'shortcut', kind: 'function', label: 'useShortcut', shape: 'bar', at: [1, 2], about: 'Listens for Ctrl+Z on the window. It receives undo from useHistory, and calls it.' },
    { id: 'autosave', kind: 'function', label: 'useAutosave', shape: 'triangle', at: [2.15, 2], about: 'Receives the plants, and saves them once they have not changed for two seconds.' },
    { id: 'plants', kind: 'state', label: 'plants', shape: 'ring', at: [1, 3], about: 'What is in the bed now. useHistory returns it, and useAutosave receives it.' },
  ],
  edges: [
    { id: 'calls', from: 'page', to: 'planner', kind: 'calls' },
    { id: 'to-history', from: 'planner', to: 'history', kind: 'calls' },
    { id: 'to-shortcut', from: 'planner', to: 'shortcut', kind: 'calls' },
    { id: 'to-autosave', from: 'planner', to: 'autosave', kind: 'calls' },
    { id: 'undo', from: 'history', to: 'shortcut', kind: 'returns' },
    { id: 'gives', from: 'history', to: 'plants', kind: 'returns' },
    { id: 'takes', from: 'plants', to: 'autosave', kind: 'returns' },
    { id: 'key', from: 'shortcut', to: 'history', kind: 'event' },
  ],
  steps: [
    {
      id: 'first', title: 'Three hooks, in order', caption: '`GardenPlanner` calls `usePlanner`, which calls the hooks in order. What the first one returns goes into the other two.',
      set: { page: { status: 'rendering' }, planner: { status: 'active' }, history: { status: 'active' }, shortcut: { status: 'active', value: 'listens' }, autosave: { status: 'active', value: 'saved' }, plants: { value: 'nothing' } },
      flow: ['calls', 'to-history', 'undo', 'gives', 'takes'], code: planner(7, 12), runs: ['GardenPlanner'],
    },
    {
      id: 'add', title: 'Basil, then carrot', caption: 'Each click gives `useHistory` a new state, so `GardenPlanner` runs. `useAutosave` gets new `plants` each time, and waits.',
      set: { page: { status: 'rendering' }, history: { status: 'active' }, autosave: { status: 'active', value: 'unsaved' }, plants: { status: 'active', value: 'Basil, Carrot' } },
      flow: ['gives', 'takes'], code: planner(14, 14), runs: ['GardenPlanner', 'GardenPlanner'],
    },
    {
      id: 'undo', title: 'Ctrl+Z', caption: '`useShortcut` calls `undo`, and `GardenPlanner` runs. `undo` is the same function as before, so the listener stays.',
      set: { page: { status: 'rendering' }, history: { status: 'active' }, shortcut: { status: 'active' }, autosave: { status: 'active', value: 'unsaved' }, plants: { status: 'active', value: 'Basil' } },
      flow: ['key', 'gives', 'takes'], code: { sample: 'use-history.ts', lines: [17, 17] }, runs: ['GardenPlanner'],
    },
    {
      id: 'pause', title: 'Two seconds later', caption: 'Nothing changed for two seconds, so the timer of `useAutosave` calls `save` with Basil. It says “saving”, and `GardenPlanner` runs.',
      set: { page: { status: 'rendering' }, autosave: { status: 'active', value: 'saving' } },
      code: autosave(12, 14), runs: ['GardenPlanner'],
    },
    {
      id: 'saved', title: 'The server answers', caption: '`useAutosave` notes what was saved, and `GardenPlanner` runs once more. `save` kept its identity, so no wait started again.',
      set: { page: { status: 'rendering' }, autosave: { status: 'active', value: 'saved' } },
      code: autosave(15, 16), runs: ['GardenPlanner'],
    },
  ],
}
