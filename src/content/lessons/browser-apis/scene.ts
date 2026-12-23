import type { Scene } from '@/engines/viz/scene-schema'

const hook = (from: number, to: number) => ({ sample: 'use-current-section.ts', lines: [from, to] as [number, number] })
const page = (from: number, to: number) => ({ sample: 'long-read.tsx', lines: [from, to] as [number, number] })
const element = (id: string, at: [number, number]) => ({ id, kind: 'element' as const, label: `#${id}`, at, about: `The section with the id “${id}”. React hands it to \`watch\` when it appears.` })

export const scene: Scene = {
  nodes: [
    { id: 'page', kind: 'component', label: 'LongReadPage', shape: 'frame', at: [0, 0], about: 'The article. It loads the sections, and gives each one `watch` as its ref.' },
    { id: 'current', kind: 'state', label: 'current', shape: 'ring', at: [1.5, 0], about: 'The section the reader is in. The observer sets it; the contents shows it.' },
    { id: 'hook', kind: 'function', label: 'useCurrentSection', shape: 'square', at: [0, 1.3], about: 'Keeps `current`, one observer, and `watch`, a ref callback that stays the same function at every render.' },
    { id: 'watch', kind: 'function', label: 'watch', shape: 'circle', at: [1.5, 1.3], about: 'React calls it with each section that appears, and calls what it returns when the section leaves.' },
    { id: 'observer', kind: 'function', label: 'observer', shape: 'bar', at: [3, 1.3], about: 'One `IntersectionObserver`, the browser’s watcher. It watches every section, and reports when one enters the top of the window.' },
    { id: 'contents', kind: 'component', label: 'Contents', at: [0, 2.6], about: 'The list of sections beside the article. It marks the current one with `aria-current`.' },
    element('dance', [1.5, 2.6]), element('maps', [2.6, 2.6]), element('counting', [3.7, 2.6]),
  ],
  edges: [
    { id: 'page-hook', from: 'page', to: 'hook', kind: 'calls' },
    { id: 'hook-watch', from: 'hook', to: 'watch', kind: 'returns' },
    { id: 'dance-watch', from: 'dance', to: 'watch', kind: 'calls' },
    { id: 'maps-watch', from: 'maps', to: 'watch', kind: 'calls' },
    { id: 'counting-watch', from: 'counting', to: 'watch', kind: 'calls' },
    { id: 'watch-observer', from: 'watch', to: 'observer', kind: 'calls' },
    { id: 'observer-current', from: 'observer', to: 'current', kind: 'event' },
    { id: 'current-contents', from: 'current', to: 'contents', kind: 'props' },
    { id: 'page-contents', from: 'page', to: 'contents', kind: 'renders' },
  ],
  steps: [
    {
      id: 'arrive', title: 'The sections arrive', caption: 'The page runs with three sections, and React calls `watch` once for each. The first call makes the observer; every call hands it a section.',
      set: { page: { status: 'rendering' }, contents: { status: 'rendering' }, watch: { status: 'active', value: '3 calls' }, observer: { status: 'active', value: 'watching 3' } },
      flow: ['dance-watch', 'maps-watch', 'counting-watch', 'watch-observer'], code: hook(8, 16), runs: ['LongReadPage', 'ShareButton', 'Contents'],
    },
    {
      id: 'report', title: 'The reader scrolls', caption: '`#maps` reaches the top of the window. The observer reports it, and `setCurrent` runs the page again. `Contents` marks Maps.',
      set: { maps: { status: 'active' }, observer: { status: 'active', value: 'maps in view' }, current: { status: 'active', value: 'maps' }, page: { status: 'rendering' }, contents: { status: 'rendering' } },
      flow: ['observer-current', 'current-contents'], code: hook(10, 12), runs: ['LongReadPage', 'ShareButton', 'Contents'],
    },
    {
      id: 'same', title: 'Nothing starts again', caption: '`watch` is the same function as before, so React does not call it again. The same observer still watches the same three sections.',
      set: { watch: { status: 'skipped', value: 'not called' }, observer: { value: 'watching 3' } },
      code: page(36, 37),
    },
    {
      id: 'leave', title: 'The article leaves', caption: 'The reader goes to another page. React runs each cleanup, and `unobserve` takes every section away. Nothing is watched.',
      set: { page: { status: 'skipped', value: 'gone' }, dance: { status: 'skipped' }, maps: { status: 'skipped' }, counting: { status: 'skipped' }, observer: { status: 'active', value: 'watching 0' } },
      code: hook(15, 15),
    },
  ],
}
