import { useEffect, useState } from 'react'
import { trainPassed } from './track-events'

export function Counter() {
  const [trains, setTrains] = useState(0)
  useEffect(() => {
    trainPassed.listen(() => setTrains((n) => n + 1))
  }, [])

  return <p>{trains} trains</p>
}
