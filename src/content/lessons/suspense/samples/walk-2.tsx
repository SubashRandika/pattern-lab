import { useEffect, useState } from 'react'
import { getReports, getRoute, getWeather, type Report, type Route, type Weather } from './walks'

type Walk = { route: Route; weather: Weather; reports: Report[] }

export function WalkPage({ walk }: { walk: string }) {
  const [data, setData] = useState<Walk>()
  useEffect(() => {
    let current = true
    Promise.all([getRoute(walk), getWeather(walk), getReports(walk)]).then(([route, weather, reports]) => {
      if (current) setData({ route, weather, reports })
    })
    return () => { current = false }
  }, [walk])

  if (!data) return <><h1>{walk}</h1><p role="status">Loading the walk…</p></>
  const { route, weather, reports } = data
  return (
    <>
      <h1>{walk}</h1>
      <p>{route.distance}, {route.climb} of climbing, from {route.start}</p>
      <p>Weather on top: {weather.sky}, wind {weather.wind}</p>
      <ul aria-label="Reports">{reports.map((r) => <li key={r.id}>{r.by}: {r.text}</li>)}</ul>
    </>
  )
}
