import { useState, useTransition } from 'react'
import { matches } from './match-data'
import { loadMatch } from './loads'
import { Part } from './part'
import { Commentary, Lineups, Score, Statistics } from './parts'

export function MatchPage() {
  const [match, setMatch] = useState(() => loadMatch('m1'))
  const [isPending, startTransition] = useTransition()

  return (
    <>
      <nav aria-label="Matches" aria-busy={isPending}>
        {matches.map((m) => (
          <button key={m.id} aria-current={m.id === match.id} onClick={() => startTransition(() => setMatch(loadMatch(m.id)))}>
            {m.title}
          </button>
        ))}
      </nav>
      <Part name="match">
        <Score score={match.score} />
        <Lineups lineups={match.lineups} />
        <Part key={`commentary-${match.id}`} name="commentary"><Commentary comments={match.commentary} /></Part>
        <Part key={`statistics-${match.id}`} name="statistics"><Statistics stats={match.stats} /></Part>
      </Part>
    </>
  )
}
