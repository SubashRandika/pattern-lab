import { createWalkPage } from './walk-page'

const promises = new Map<string, Promise<unknown>>()
/** A slow network: each part arrives after its own time, and is kept for next time. */
function slow<T>(key: string, ms: number, value: T): Promise<T> {
  if (!promises.has(key)) promises.set(key, new Promise((resolve) => setTimeout(() => resolve(value), ms)))
  return promises.get(key) as Promise<T>
}

const WalkPage = createWalkPage({
  route: (walk) => slow(`route:${walk}`, 600, walk === 'Snowdon' ? { distance: '14 km', start: 'Llanberis' } : { distance: '17 km', start: 'Glen Nevis' }),
  weather: (walk) => slow(`weather:${walk}`, 900, { sky: walk === 'Snowdon' ? 'sunny spells' : 'low cloud' }),
  reports: (walk) => slow(`reports:${walk}`, 2000, [{ id: 1, text: `Clear path up ${walk}` }]),
})

export function App() {
  return <WalkPage />
}
