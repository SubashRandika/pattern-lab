import { useState } from 'react'
import { trainPassed } from './track-events'
import { useListen } from './use-listen'

export function LogBook() {
  const [trains, setTrains] = useState<string[]>([])

  useListen(trainPassed, ({ train }) => {
    setTrains((all) => [...all, train])
  })

  return (
    <section>
      <h2>Log book</h2>
      <p>{trains.join(', ') || 'No trains yet'}</p>
    </section>
  )
}
