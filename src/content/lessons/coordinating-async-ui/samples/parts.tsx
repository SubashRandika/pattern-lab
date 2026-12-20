import { use } from 'react'
import { Chart } from './loads'
import type { Comment, Lineups as Teams, Score as Result, Stats } from './match-data'

export function Score({ score }: { score: Promise<Result> }) {
  const s = use(score)
  return <h2>{s.home} {s.homeGoals}–{s.awayGoals} {s.away}</h2>
}

export function Lineups({ lineups }: { lineups: Promise<Teams> }) {
  const l = use(lineups)
  return <p>{l.home.join(', ')} against {l.away.join(', ')}</p>
}

export function Commentary({ comments }: { comments: Promise<Comment[]> }) {
  return <ol>{use(comments).map((c) => <li key={c.minute}>{c.minute}′ {c.text}</li>)}</ol>
}

export function Statistics({ stats }: { stats: Promise<Stats> }) {
  return <Chart stats={use(stats)} />
}
