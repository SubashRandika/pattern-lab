import { useEffect, useState } from 'react'
import { fetchStation, type Station } from './bikes'
import { Boundary } from './parts'

function StationNumbers({ code }: { code: string }) {
  const [station, setStation] = useState<Station | null>(null)

  useEffect(() => {
    fetchStation(code).then(setStation)
  }, [code])

  if (!station) return <p role="status">Loading the station…</p>
  return <><h2>{station.name}</h2><p>{station.bikes} bikes, {station.docks} free docks</p></>
}

export function StationPage({ code }: { code: string }) {
  return (
    <Boundary fallback={() => <p role="alert">This station could not be loaded.</p>}>
      <StationNumbers code={code} />
    </Boundary>
  )
}
