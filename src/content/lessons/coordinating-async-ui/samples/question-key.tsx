import { useState, useTransition } from 'react'
import { matches } from './match-data'
import { loadMatch } from './loads'
import { Part } from './part'
import { Lineups, Score } from './parts'

export function MatchPage() {
  const [match, setMatch] = useState(() => loadMatch('m1'))
  const [, startTransition] = useTransition()

  return (
    <>
      {matches.map((m) => (
        <button key={m.id} onClick={() => startTransition(() => setMatch(loadMatch(m.id)))}>{m.title}</button>
      ))}
      <Part key={match.id} name="match">
        <Score score={match.score} />
        <Lineups lineups={match.lineups} />
      </Part>
    </>
  )
}
