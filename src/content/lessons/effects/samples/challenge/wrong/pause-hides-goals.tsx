import { useEffect, useState } from 'react'

/** Connects to a match. `onGoal` is called at every goal. Returns a function that ends the connection. */
type Connect = (match: string, onGoal: () => void) => () => void

export function LiveScore({ match, connect }: { match: string; connect: Connect }) {
  const [goals, setGoals] = useState(0)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    const stop = connect(match, () => { if (!paused) setGoals((n) => n + 1) })
    return () => stop()
  }, [match, connect, paused])

  return (
    <>
      <p>Watching {match}. Goals seen: {goals}</p>
      <button onClick={() => setPaused(!paused)}>{paused ? 'Go on' : 'Pause'}</button>
    </>
  )
}
