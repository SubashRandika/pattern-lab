import { useState } from 'react'
import { loadMatch } from './loads'
import { Part } from './part'
import { Commentary, Lineups, Score, Statistics } from './parts'

export function MatchPage() {
  const [match] = useState(() => loadMatch('m1'))

  // One part for the whole page: it waits for the slowest, and fails with any.
  return (
    <Part name="match">
      <Score score={match.score} />
      <Lineups lineups={match.lineups} />
      <Commentary comments={match.commentary} />
      <Statistics stats={match.stats} />
    </Part>
  )
}
