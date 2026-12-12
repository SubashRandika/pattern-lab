import { useEffect, useState } from 'react'

/** Stands in for a real connection. It scores a goal every two seconds, and returns a function that ends it. */
function connect(match: string, onGoal: () => void) {
  console.log(`Connected to ${match}`)
  const timer = setInterval(onGoal, 2000)
  return () => {
    console.log(`Left ${match}`)
    clearInterval(timer)
  }
}

export function Score({ match }: { match: string }) {
  const [goals, setGoals] = useState(0)

  useEffect(() => {
    const stop = connect(match, () => setGoals((n) => n + 1))
    return stop
  }, [match])

  return <p>Watching {match}. Goals seen: {goals}</p>
}

export function App() {
  const [match, setMatch] = useState('Final')
  const [open, setOpen] = useState(true)
  return (
    <>
      <button onClick={() => setMatch(match === 'Final' ? 'Semi-final' : 'Final')}>Other match</button>
      <button onClick={() => setOpen(!open)}>{open ? 'Close' : 'Open'}</button>
      {open && <Score match={match} />}
    </>
  )
}
