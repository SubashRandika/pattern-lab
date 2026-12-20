import { Component, type ComponentType, lazy, type ReactNode, Suspense, use, useState, useTransition } from 'react'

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

/** Loads on its own and fails on its own: an error boundary and a Suspense boundary in one place. */
function Part({ name, children }: { name: string; children: ReactNode }) {
  return (
    <Boundary fallback={<p role="alert">The {name} could not be loaded.</p>}>
      <Suspense fallback={<p role="status">Loading the {name}…</p>}>{children}</Suspense>
    </Boundary>
  )
}

export function createMatchPage(server: MatchServer) {
  let chartCode: ReturnType<MatchServer['loadChart']> | null = null
  const chartCodeOnce = () => (chartCode ??= server.loadChart())
  const Chart = lazy(chartCodeOnce)

  // Every load of a match starts here, at once, with the chart's code.
  function loadMatch(id: string) {
    chartCodeOnce()
    return { id, score: server.fetchScore(id), lineups: server.fetchLineups(id), stats: server.fetchStats(id) }
  }
  type Loads = ReturnType<typeof loadMatch>

  function Score({ match }: { match: Loads }) {
    const s = use(match.score)
    return (
      <>
        <h2>{s.home} {s.homeGoals}–{s.awayGoals} {s.away}</h2>
        <Part key={`commentary-${match.id}`} name="commentary"><Commentary id={match.id} /></Part>
      </>
    )
  }
  function Lineups({ match }: { match: Loads }) {
    const l = use(match.lineups)
    return <p>{l.home.join(', ')} against {l.away.join(', ')}</p>
  }
  const comments = new Map<string, Promise<Comment[]>>()
  function Commentary({ id }: { id: string }) {
    if (!comments.has(id)) comments.set(id, server.fetchCommentary(id))
    return <ol>{use(comments.get(id)!).map((c) => <li key={c.minute}>{c.minute}′ {c.text}</li>)}</ol>
  }
  function Statistics({ match }: { match: Loads }) {
    return <Chart stats={use(match.stats)} />
  }

  return function MatchPage({ matches }: { matches: Match[] }) {
    const [match, setMatch] = useState(() => loadMatch(matches[0]?.id ?? ''))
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
          <Score match={match} />
          <Lineups match={match} />
          <Part key={`statistics-${match.id}`} name="statistics"><Statistics match={match} /></Part>
        </Part>
      </>
    )
  }
}
