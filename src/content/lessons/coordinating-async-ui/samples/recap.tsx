import { useState, useTransition } from 'react'
import { matches } from './match-data'
import { loadMatch } from './loads'
import { Part } from './part'
import { Commentary, Lineups, Score, Statistics } from './parts'

export function MatchPage() {
  const [match, setMatch] = useState(() => loadMatch('m1')) // all loads at once
  const [isPending, startTransition] = useTransition()
  const open = (id: string) => startTransition(() => setMatch(loadMatch(id)))
  return (
    <>
      <nav aria-busy={isPending}>
        {matches.map((m) => <button key={m.id} onClick={() => open(m.id)}>{m.title}</button>)}
      </nav>
      <Part name="match">
        <Score score={match.score} />
        <Lineups lineups={match.lineups} />
        <Part key={`c-${match.id}`} name="commentary"><Commentary comments={match.commentary} /></Part>
        <Part key={`s-${match.id}`} name="statistics"><Statistics stats={match.stats} /></Part>
      </Part>
    </>
  )
}
