import { startTransition, Suspense, use, useState } from 'react'

export type WalkData = {
  route: (walk: string) => Promise<{ distance: string; start: string }>
  weather: (walk: string) => Promise<{ sky: string }>
  reports: (walk: string) => Promise<{ id: number; text: string }[]>
}

export function createWalkPage(data: WalkData) {
  function Route({ walk }: { walk: string }) {
    const route = use(data.route(walk))
    return <p>Route: {route.distance} from {route.start}</p>
  }
  function Weather({ walk }: { walk: string }) {
    const weather = use(data.weather(walk))
    return <p>Weather: {weather.sky}</p>
  }
  function Reports({ walk }: { walk: string }) {
    const reports = use(data.reports(walk))
    return <ul aria-label="Reports">{reports.map((r) => <li key={r.id}>{r.text}</li>)}</ul>
  }

  return function WalkPage() {
    const [walk, setWalk] = useState('Ben Nevis')
    return (
      <>
        <nav>
          {['Ben Nevis', 'Snowdon'].map((name) => (
            <button key={name} onClick={() => startTransition(() => setWalk(name))}>{name}</button>
          ))}
        </nav>
        <h1>{walk}</h1>
        <Suspense key={walk} fallback={<p role="status">Loading the walk…</p>}>
          <Route walk={walk} />
          <Suspense fallback={<p role="status">Loading the weather…</p>}>
            <Weather walk={walk} />
          </Suspense>
          <Suspense fallback={<p role="status">Loading reports…</p>}>
            <Reports walk={walk} />
          </Suspense>
        </Suspense>
      </>
    )
  }
}
