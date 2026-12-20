import { createMatchPage, type Stats } from './match-page'

// A server with real waits. Change them to see how the page behaves.
const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))
const games = {
  m1: { score: { home: 'Rovers', away: 'United', homeGoals: 2, awayGoals: 1 }, lineups: { home: ['Okafor', 'Byrne', 'Silva'], away: ['Hughes', 'Tanaka', 'Moreau'] }, commentary: [{ minute: 12, text: 'Silva scores for Rovers.' }], stats: { possession: [55, 45], shots: [9, 6] } },
  m2: { score: { home: 'City', away: 'Athletic', homeGoals: 0, awayGoals: 0 }, lineups: { home: ['Kowalski', 'Adeyemi', 'Lund'], away: ['Ferreira', 'Doyle', 'Nakamura'] }, commentary: [{ minute: 5, text: 'Kick-off at the City Ground.' }], stats: { possession: [48, 52], shots: [3, 4] } },
} as const
type Id = keyof typeof games

function Chart({ stats }: { stats: Stats }) {
  return <p>Possession {stats.possession[0]}% – {stats.possession[1]}%, shots {stats.shots[0]} – {stats.shots[1]}</p>
}

const MatchPage = createMatchPage({
  fetchScore: async (id) => { await wait(300); return games[id as Id].score },
  fetchLineups: async (id) => { await wait(500); return { home: [...games[id as Id].lineups.home], away: [...games[id as Id].lineups.away] } },
  fetchCommentary: async (id) => { await wait(900); return [...games[id as Id].commentary] },
  fetchStats: async (id) => { await wait(700); const s = games[id as Id].stats; return { possession: [s.possession[0], s.possession[1]], shots: [s.shots[0], s.shots[1]] } },
  loadChart: async () => { await wait(600); return { default: Chart } },
})

export function App() {
  return <MatchPage matches={[{ id: 'm1', title: 'Rovers v United' }, { id: 'm2', title: 'City v Athletic' }]} />
}
