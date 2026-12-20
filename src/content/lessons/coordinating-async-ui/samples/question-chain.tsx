import { use } from 'react'
import { fetchCommentary, fetchScore } from './match-data'
import { Part } from './part'

const asked = new Map<string, Promise<unknown>>()
const once = <T,>(key: string, load: () => Promise<T>) => (asked.get(key) ?? asked.set(key, load()).get(key)) as Promise<T>

function Commentary({ id }: { id: string }) {
  const comments = use(once(`commentary ${id}`, () => fetchCommentary(id)))
  return <ol>{comments.map((c) => <li key={c.minute}>{c.minute}′ {c.text}</li>)}</ol>
}

export function Score({ id }: { id: string }) {
  const s = use(once(`score ${id}`, () => fetchScore(id)))
  return (
    <>
      <h2>{s.home} {s.homeGoals}–{s.awayGoals} {s.away}</h2>
      <Part name="commentary"><Commentary id={id} /></Part>
    </>
  )
}
