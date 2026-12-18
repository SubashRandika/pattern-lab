import { useEffect, useState } from 'react'
import { getReports, getRoute, getWeather } from './walks'

function useLoaded<T>(load: (walk: string) => Promise<T>, walk: string) {
  const [data, setData] = useState<T>()
  useEffect(() => {
    let current = true
    load(walk).then((value) => { if (current) setData(value) })
    return () => { current = false }
  }, [load, walk])
  return data
}

function Route({ walk }: { walk: string }) {
  const route = useLoaded(getRoute, walk)
  if (!route) return <p role="status">Loading the route…</p>
  return <p>{route.distance}, {route.climb} of climbing, from {route.start}</p>
}

function Weather({ walk }: { walk: string }) {
  const weather = useLoaded(getWeather, walk)
  if (!weather) return <p role="status">Loading the weather…</p>
  return <p>Weather on top: {weather.sky}, wind {weather.wind}</p>
}

function Reports({ walk }: { walk: string }) {
  const reports = useLoaded(getReports, walk)
  if (!reports) return <p role="status">Loading reports…</p>
  return <ul aria-label="Reports">{reports.map((r) => <li key={r.id}>{r.by}: {r.text}</li>)}</ul>
}

export function WalkPage({ walk }: { walk: string }) {
  return (
    <>
      <h1>{walk}</h1>
      <Route walk={walk} />
      <Weather walk={walk} />
      <Reports walk={walk} />
    </>
  )
}
