import { Suspense, use, useState } from 'react'
import { fetchStation, type Station } from './bikes'

async function untilItWorks(code: string): Promise<Station> {
  for (;;) {
    try {
      return await fetchStation(code)
    } catch {
      // try again
    }
  }
}

function StationNumbers({ station }: { station: Promise<Station> }) {
  const { name, bikes, docks } = use(station)
  return <><h2>{name}</h2><p>{bikes} bikes, {docks} free docks</p></>
}

export function StationPage({ code }: { code: string }) {
  const [station] = useState(() => untilItWorks(code))
  return (
    <Suspense fallback={<p role="status">Loading the station…</p>}>
      <StationNumbers station={station} />
    </Suspense>
  )
}
