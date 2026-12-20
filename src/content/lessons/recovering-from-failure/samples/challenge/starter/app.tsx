import { createStationPage, type Station } from './station-page'

// A server that is busy now and then: the first two requests, and every fifth after that, answer 503.
// Station 1003 has closed, so it answers 404.
let requests = 0
async function fetchStation(code: string): Promise<Station> {
  requests++
  await new Promise((resolve) => setTimeout(resolve, 300))
  if (requests <= 2 || requests % 5 === 0) throw Object.assign(new Error('Service Unavailable'), { status: 503 })
  if (code === '1003') throw Object.assign(new Error('Not Found'), { status: 404 })
  return { code, name: code === '1001' ? 'Riverside Docks' : 'Market Square', bikes: 12 - (requests % 12), docks: 4 + (requests % 12) }
}

const StationPage = createStationPage(fetchStation, { firstWait: 1000, refreshEvery: 10_000 })

export function App() {
  return <StationPage code="1001" />
}
