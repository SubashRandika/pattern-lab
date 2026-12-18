import { useEffect, useState } from 'react'

export function Rounds() {
  const [reps, setReps] = useState(0)
  const [round, setRound] = useState(1)
  const [over, setOver] = useState(false)

  useEffect(() => {
    if (reps === 10) {
      setReps(0)
      setRound(round + 1)
    }
  }, [reps, round])

  useEffect(() => {
    if (round === 4) setOver(true)
  }, [round])

  if (over) return <p>Over</p>
  return <button onClick={() => setReps(reps + 1)}>Round {round}: {reps} reps</button>
}
