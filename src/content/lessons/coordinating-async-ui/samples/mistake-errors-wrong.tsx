import { Suspense, useState } from 'react'
import { loadMatch } from './loads'
import { Part } from './part'
import { Commentary, Lineups, Score, Statistics } from './parts'

export function MatchPage() {
  const [match] = useState(() => loadMatch('m1'))
  return (
    <Part name="match">
      <Score score={match.score} />
      <Lineups lineups={match.lineups} />
      <Part name="details">
        <Suspense fallback={<p role="status">Loading the commentary…</p>}><Commentary comments={match.commentary} /></Suspense>
        <Suspense fallback={<p role="status">Loading the statistics…</p>}><Statistics stats={match.stats} /></Suspense>
      </Part>
    </Part>
  )
}
