import { use } from 'react'
import { getReports, getRoute, getWeather } from './walks'

export function Route({ walk }: { walk: string }) {
  const route = use(getRoute(walk))
  return <p>{route.distance}, {route.climb} of climbing, from {route.start}</p>
}

export function Weather({ walk }: { walk: string }) {
  const weather = use(getWeather(walk))
  return <p>Weather on top: {weather.sky}, wind {weather.wind}</p>
}

export function Reports({ walk }: { walk: string }) {
  const reports = use(getReports(walk))
  return <ul aria-label="Reports">{reports.map((r) => <li key={r.id}>{r.by}: {r.text}</li>)}</ul>
}

export function Loading({ what }: { what: string }) {
  return <p role="status">Loading {what}…</p>
}
