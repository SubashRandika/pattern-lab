import { useState } from 'react'
import { matches } from './match-data'
import { loadMatch } from './loads'
import { Part } from './part'
import { Commentary, Lineups, Score, Statistics } from './parts'

export function MatchPage() {
  const [match, setMatch] = useState(() => loadMatch('m1'))

  return (
    <>
      <nav aria-label="Matches">
        {matches.map((m) => <button key={m.id} onClick={() => setMatch(loadMatch(m.id))}>{m.title}</button>)}
      </nav>
      <Part name="score"><Score score={match.score} /></Part>
      <Part name="line-ups"><Lineups lineups={match.lineups} /></Part>
      <Part name="commentary"><Commentary comments={match.commentary} /></Part>
      <Part name="statistics"><Statistics stats={match.stats} /></Part>
    </>
  )
}
