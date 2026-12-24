import { useState } from 'react'

export function Railway() {
  const [rings, setRings] = useState(0)
  const [trains, setTrains] = useState<string[]>([])

  // The sensor calls this when a train passes.
  function pass(train: string) {
    setRings((n) => n + 1)
    setTrains((all) => [...all, train])
  }

  return (
    <>
      <button onClick={() => pass('IC 7')}>IC 7 passes</button>
      <p>Bell: {rings}</p>
      <p>Log: {trains.join(', ')}</p>
    </>
  )
}
