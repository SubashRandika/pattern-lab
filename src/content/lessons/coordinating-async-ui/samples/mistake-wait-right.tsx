import { useState } from 'react'
import { loadMatch } from './loads'
import { Part } from './part'
import { Commentary, Lineups, Score, Statistics } from './parts'

// No waits of your own: React already shows newly loaded parts about 0.3 s apart.
export function MatchPage() {
  const [match] = useState(() => loadMatch('m1'))
  return (
    <Part name="match">
      <Score score={match.score} />
      <Lineups lineups={match.lineups} />
      <Part name="commentary"><Commentary comments={match.commentary} /></Part>
      <Part name="statistics"><Statistics stats={match.stats} /></Part>
    </Part>
  )
}
