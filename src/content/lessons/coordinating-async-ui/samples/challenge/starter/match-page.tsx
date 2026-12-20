import { Component, type ComponentType, lazy, type ReactNode, Suspense, use, useState } from 'react'

export type Match = { id: string; title: string }
export type Score = { home: string; away: string; homeGoals: number; awayGoals: number }
export type Lineups = { home: string[]; away: string[] }
export type Comment = { minute: number; text: string }
export type Stats = { possession: [number, number]; shots: [number, number] }
export type MatchServer = {
  fetchScore: (id: string) => Promise<Score>
  fetchLineups: (id: string) => Promise<Lineups>
  fetchCommentary: (id: string) => Promise<Comment[]>
  fetchStats: (id: string) => Promise<Stats>
  /** The chart's code, which is large: load it only for a match page. */
  loadChart: () => Promise<{ default: ComponentType<{ stats: Stats }> }>
}

class Boundary extends Component<{ fallback: ReactNode; children: ReactNode }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  render() {
    return this.state.failed ? this.props.fallback : this.props.children
  }
}

export function createMatchPage(server: MatchServer) {
  const Chart = lazy(server.loadChart)

  // Each part asks for its data when it first renders, and keeps the promise here.
  const loaded = new Map<string, Promise<unknown>>()
  function once<T>(key: string, load: () => Promise<T>): Promise<T> {
    if (!loaded.has(key)) loaded.set(key, load())
    return loaded.get(key) as Promise<T>
  }

  function Score({ id }: { id: string }) {
    const s = use(once(`score ${id}`, () => server.fetchScore(id)))
    return (
      <>
        <h2>{s.home} {s.homeGoals}–{s.awayGoals} {s.away}</h2>
        <Suspense fallback={<p role="status">Loading the commentary…</p>}>
          <Commentary id={id} />
        </Suspense>
      </>
    )
  }
  function Lineups({ id }: { id: string }) {
    const l = use(once(`lineups ${id}`, () => server.fetchLineups(id)))
    return <p>{l.home.join(', ')} against {l.away.join(', ')}</p>
  }
  function Commentary({ id }: { id: string }) {
    const comments = use(once(`commentary ${id}`, () => server.fetchCommentary(id)))
    return <ol>{comments.map((c) => <li key={c.minute}>{c.minute}′ {c.text}</li>)}</ol>
  }
  function Statistics({ id }: { id: string }) {
    return <Chart stats={use(once(`stats ${id}`, () => server.fetchStats(id)))} />
  }

  return function MatchPage({ matches }: { matches: Match[] }) {
    const [id, setId] = useState(matches[0]?.id ?? '')

    return (
      <Boundary fallback={<p role="alert">Something went wrong.</p>}>
        <nav aria-label="Matches">
          {matches.map((m) => <button key={m.id} aria-current={m.id === id} onClick={() => setId(m.id)}>{m.title}</button>)}
        </nav>
        <Suspense fallback={<p role="status">Loading the score…</p>}><Score id={id} /></Suspense>
        <Suspense fallback={<p role="status">Loading the line-ups…</p>}><Lineups id={id} /></Suspense>
        <Suspense fallback={<p role="status">Loading the statistics…</p>}><Statistics id={id} /></Suspense>
      </Boundary>
    )
  }
}
