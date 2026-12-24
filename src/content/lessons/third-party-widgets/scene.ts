import type { Scene } from '@/engines/viz/scene-schema'

const map = (from: number, to: number) => ({ sample: 'sightings-map.tsx', lines: [from, to] as [number, number] })
const page = (from: number, to: number) => ({ sample: 'sightings-page.tsx', lines: [from, to] as [number, number] })

export const scene: Scene = {
  nodes: [
    { id: 'page', kind: 'component', label: 'SightingsPage', shape: 'frame', at: [0, 0], about: 'Has the birds of today, and knows which one is chosen.' },
    { id: 'select', kind: 'function', label: 'onSelect', shape: 'bar', at: [1.6, 0], about: 'The page’s function for a click on a bird. It is a new one at every render.' },
    { id: 'selected', kind: 'state', label: 'selected', shape: 'ring', at: [3.1, 0], about: 'The bird that is chosen. It is state of the page.' },
    { id: 'wrapper', kind: 'component', label: 'SightingsMap', shape: 'square', at: [0, 1.3], about: 'Stands between React and the library. It has props on one side, and method calls on the other.' },
    { id: 'lib', kind: 'function', label: 'TileMap', shape: 'triangle', at: [1.6, 1.3], about: 'The map of the library. It lives as long as the component, and keeps its own zoom.' },
    { id: 'box', kind: 'element', label: 'box', shape: 'circle', at: [0, 2.6], about: 'An empty `<div>`. React makes it, and never looks inside.' },
    { id: 'marks', kind: 'element', label: 'marks', at: [1.6, 2.6], about: 'The birds on the map. The library makes these elements, and React does not know them.' },
  ],
  edges: [
    { id: 'page-wrapper', from: 'page', to: 'wrapper', kind: 'renders' },
    { id: 'wrapper-box', from: 'wrapper', to: 'box', kind: 'renders' },
    { id: 'wrapper-lib', from: 'wrapper', to: 'lib', kind: 'calls' },
    { id: 'lib-marks', from: 'lib', to: 'marks', kind: 'calls' },
    { id: 'lib-select', from: 'lib', to: 'select', kind: 'event' },
    { id: 'select-selected', from: 'select', to: 'selected', kind: 'calls' },
  ],
  steps: [
    {
      id: 'mount', title: 'An empty box', caption: 'React renders the page and `SightingsMap`, which gives it a `box` with nothing inside.',
      set: { page: { status: 'rendering', value: '3 birds' }, wrapper: { status: 'rendering' }, box: { status: 'active', value: 'empty' } },
      flow: ['page-wrapper', 'wrapper-box'], code: map(26, 26), runs: ['SightingsPage', 'SightingsMap'],
    },
    {
      id: 'make', title: 'The map is made', caption: 'The first effect makes a `TileMap` in the `box`. The second hands it the birds, and the library draws them.',
      set: { wrapper: { status: 'active' }, lib: { status: 'active', value: 'zoom 1' }, marks: { status: 'active', value: '3 birds' }, box: { value: 'the library’s' } },
      flow: ['wrapper-lib', 'lib-marks'], code: map(12, 24),
    },
    {
      id: 'zoom', title: 'Somebody zooms in', caption: '`TileMap` moves its own marks. No component runs, because React has no part in it.',
      set: { lib: { status: 'active', value: 'zoom 2' }, marks: { status: 'active' } },
      flow: ['lib-marks'], code: map(20, 20),
    },
    {
      id: 'report', title: 'A new bird', caption: 'Both components run. The second effect calls `setMarks` on the same map, so the zoom stays. React leaves the `box` alone.',
      set: { page: { status: 'rendering', value: '4 birds' }, wrapper: { status: 'rendering' }, lib: { status: 'active' }, marks: { status: 'active', value: '4 birds' }, box: { status: 'skipped' } },
      flow: ['page-wrapper', 'wrapper-lib', 'lib-marks'], code: map(22, 24), runs: ['SightingsPage', 'SightingsMap'],
    },
    {
      id: 'click', title: 'A click on a mark', caption: '`TileMap` tells its one listener. The effect event calls the newest `onSelect`, and the page keeps the bird in `selected`.',
      set: { lib: { status: 'active' }, select: { status: 'active' }, selected: { status: 'active', value: 'heron' }, page: { status: 'rendering' }, wrapper: { status: 'rendering' } },
      flow: ['lib-select', 'select-selected'], code: map(14, 14), runs: ['SightingsPage', 'SightingsMap'],
    },
    {
      id: 'leave', title: 'The map leaves', caption: 'Somebody hides the map. The cleanup calls `destroy`, and the library takes away its elements and listeners. `selected` stays with the page.',
      set: { page: { status: 'rendering' }, wrapper: { status: 'skipped', value: 'gone' }, lib: { status: 'skipped', value: 'destroyed' }, marks: { status: 'skipped', value: 'gone' }, box: { status: 'skipped', value: 'gone' } },
      code: page(18, 21), runs: ['SightingsPage'],
    },
  ],
}
