import type { Scene } from '@/engines/viz/scene-schema'

const page = (from: number, to: number) => ({ sample: 'parcel.tsx', lines: [from, to] as [number, number] })
const boundary = (from: number, to: number) => ({ sample: 'error-boundary.tsx', lines: [from, to] as [number, number] })
const rendering = { status: 'rendering' } as const
const active = { status: 'active' } as const
const skipped = { status: 'skipped' } as const

export const scene: Scene = {
  nodes: [
    { id: 'page', kind: 'component', label: 'ParcelPage', shape: 'frame', at: [2, 0], about: 'The tracking page. The parcel’s status is the reason people open it. The map and the suggestions are extras.' },
    { id: 'report', kind: 'function', label: 'report', at: [4.4, 0], about: 'Sends an error, with the components it happened in, to the team. `componentDidCatch` calls it.' },
    { id: 'status', kind: 'component', label: 'Status', at: [0, 1.3], about: 'The parcel’s status. It is outside every boundary: a boundary near the top of the app would catch its errors.' },
    { id: 'map-boundary', kind: 'element', label: 'ErrorBoundary', at: [1.6, 1.3], about: 'The boundary around the map. Its fallback says “The map is not available.”' },
    { id: 'boundary', kind: 'element', label: 'ErrorBoundary', shape: 'square', at: [3.2, 1.3], about: 'The boundary around the suggestions. It catches errors thrown while the components below it render.' },
    { id: 'error', kind: 'state', label: 'error', shape: 'ring', at: [4.8, 1.3], about: 'The boundary’s state. `getDerivedStateFromError` puts the error here, and Try again empties it.' },
    { id: 'van-map', kind: 'component', label: 'VanMap', shape: 'triangle', at: [1.6, 2.6], about: 'Draws where the van is. The map module throws when there is no van.' },
    { id: 'suggestions', kind: 'component', label: 'Suggestions', shape: 'circle', at: [3, 2.6], about: 'Lists what the shop suggests. One of the shop’s answers has no `items`, and `items.map` throws.' },
    { id: 'fallback', kind: 'element', label: 'fallback', shape: 'bar', at: [4.4, 2.6], about: 'What the boundary shows instead of its children: a message, inside `role="alert"`, and Try again.' },
  ],
  edges: [
    { id: 'show-status', from: 'page', to: 'status', kind: 'renders' },
    { id: 'show-map-boundary', from: 'page', to: 'map-boundary', kind: 'renders' },
    { id: 'show-boundary', from: 'page', to: 'boundary', kind: 'renders' },
    { id: 'show-map', from: 'map-boundary', to: 'van-map', kind: 'renders' },
    { id: 'show-suggestions', from: 'boundary', to: 'suggestions', kind: 'renders' },
    { id: 'throw', from: 'suggestions', to: 'boundary', kind: 'event' },
    { id: 'map-throw', from: 'van-map', to: 'map-boundary', kind: 'event' },
    { id: 'keep', from: 'boundary', to: 'error', kind: 'returns' },
    { id: 'show-fallback', from: 'boundary', to: 'fallback', kind: 'renders' },
    { id: 'send', from: 'boundary', to: 'report', kind: 'calls' },
  ],
  steps: [
    {
      id: 'throws', title: 'Suggestions throws', caption: '`ParcelPage` renders its parts. `Suggestions` throws: the shop’s answer has no `items`.',
      set: { page: rendering, status: rendering, 'map-boundary': active, 'van-map': rendering, boundary: active, suggestions: { status: 'active', value: 'throws' } },
      flow: ['show-boundary', 'show-suggestions', 'throw'], code: page(14, 16),
      runs: ['ParcelPage', 'Details', 'Status', 'ErrorBoundary', 'VanMap', 'ErrorBoundary', 'Suggestions'],
    },
    {
      id: 'again', title: 'Called again', caption: 'In development, React then calls `Suggestions` and the components above it once more. Nothing is on screen yet.',
      set: { suggestions: { status: 'active', value: 'throws' } },
      flow: ['throw'], code: page(14, 16),
      runs: ['Suggestions', 'Details', 'ParcelPage', 'ErrorBoundary'],
    },
    {
      id: 'once-more', title: 'Once more', caption: 'React renders the page once more. `Suggestions` throws again.',
      set: { page: rendering, status: rendering, 'map-boundary': active, 'van-map': rendering, boundary: active, suggestions: { status: 'active', value: 'throws' } },
      flow: ['show-boundary', 'show-suggestions', 'throw'], code: page(14, 16),
      runs: ['ParcelPage', 'Details', 'Status', 'ErrorBoundary', 'VanMap', 'ErrorBoundary', 'Suggestions'],
    },
    {
      id: 'fallback', title: 'The fallback', caption: 'Now the nearest `ErrorBoundary` keeps the error in `error`, and shows `fallback` instead of `Suggestions`. `Status` and `VanMap` stay.',
      set: { boundary: { status: 'active', value: 'shows fallback' }, suggestions: skipped, error: { status: 'active', value: 'TypeError' }, fallback: rendering },
      flow: ['keep', 'show-fallback'], code: boundary(13, 15), runs: ['ErrorBoundary'],
    },
    {
      id: 'report', title: 'Reported once', caption: 'The page is on screen. Now `componentDidCatch` runs, once, and sends the error with the component stack to `report`.',
      set: { boundary: active, error: active, report: rendering },
      flow: ['send'], code: boundary(17, 19), runs: ['report'],
    },
    {
      id: 'retry', title: 'Try again', caption: 'Try again empties `error`, so `Suggestions` runs again. The shop’s answer is still wrong: it throws, and is reported, again.',
      set: { boundary: { status: 'active', value: 'shows fallback' }, suggestions: skipped, error: { status: 'active', value: 'TypeError again' }, fallback: rendering, report: rendering },
      flow: ['show-suggestions', 'throw', 'keep', 'show-fallback', 'send'], code: boundary(26, 26),
      runs: ['ErrorBoundary', 'Suggestions', 'ErrorBoundary', 'ErrorBoundary', 'Suggestions', 'ErrorBoundary', 'report'],
    },
  ],
}
