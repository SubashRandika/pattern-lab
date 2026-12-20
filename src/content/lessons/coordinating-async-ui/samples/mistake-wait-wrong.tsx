import { useState } from 'react'
import { loadMatch } from './loads'
import { Part } from './part'
import { Commentary, Lineups, Score, Statistics } from './parts'

// Each part waits at least 800 ms, so that no loading message flashes by.
const atLeast = <T,>(promise: Promise<T>, ms = 800) =>
  Promise.all([promise, new Promise((resolve) => setTimeout(resolve, ms))]).then(([value]) => value)

function loadSlowly(id: string) {
  const match = loadMatch(id)
  return { ...match, score: atLeast(match.score), lineups: atLeast(match.lineups), commentary: atLeast(match.commentary), stats: atLeast(match.stats) }
}

export function MatchPage() {
  const [match] = useState(() => loadSlowly('m1'))
  return (
    <Part name="match">
      <Score score={match.score} />
      <Lineups lineups={match.lineups} />
      <Part name="commentary"><Commentary comments={match.commentary} /></Part>
      <Part name="statistics"><Statistics stats={match.stats} /></Part>
    </Part>
  )
}
