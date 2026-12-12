import { useEffect, useState } from 'react'

type ScoreProps = { match: string; connect: (match: string, onGoal: () => void) => () => void }

export function Score({ match, connect }: ScoreProps) {
  const [goals, setGoals] = useState(0)

  useEffect(() => {
    const stop = connect(match, () => setGoals((n) => n + 1))
    return () => stop()
  }, [match, connect])

  return <p>Watching {match}. Goals seen: {goals}</p>
}
