import { useEffect, useState } from 'react'
import type { Connect } from './types'

export function Score({ match, connect }: { match: string; connect: Connect }) {
  const [goals, setGoals] = useState(0)

  useEffect(() => {
    connect(match, () => setGoals((n) => n + 1))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return <p>Watching {match}. Goals seen: {goals}</p>
}
