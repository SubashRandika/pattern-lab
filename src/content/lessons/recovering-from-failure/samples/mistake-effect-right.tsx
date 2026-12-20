import { useEffect, useState } from 'react'
import { fetchStation, type Station } from './bikes'
import { whatFailed } from './station'

function StationNumbers({ code }: { code: string }) {
  const [station, setStation] = useState<Station | null>(null)
  const [failure, setFailure] = useState<unknown>(null)

  useEffect(() => {
    let current = true
    fetchStation(code).then((s) => current && setStation(s), (error: unknown) => current && setFailure(error))
    return () => { current = false }
  }, [code])

  if (failure) return <p role="alert">{whatFailed(failure)}</p>
  if (!station) return <p role="status">Loading the station…</p>
  return <><h2>{station.name}</h2><p>{station.bikes} bikes, {station.docks} free docks</p></>
}

export function StationPage({ code }: { code: string }) {
  return <StationNumbers code={code} />
}
