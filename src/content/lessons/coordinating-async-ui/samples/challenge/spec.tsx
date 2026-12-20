import { act } from 'react'
import type { Check, CheckTools } from '@/content/challenge'
import type * as Solution from './solution/match-page'

type Times = { score: number; lineups: number; commentary: number; stats: number; chart: number }
const quick: Times = { score: 20, lineups: 20, commentary: 20, stats: 20, chart: 20 }

const matches = [{ id: 'm1', title: 'Rovers v United' }, { id: 'm2', title: 'City v Athletic' }]
const text = {
  m1: { score: 'Rovers 2–1 United', lineups: 'Okafor, Byrne, Silva against Hughes, Tanaka, Moreau', comment: '12′ Silva scores for Rovers.', stats: 'Possession 55% – 45%' },
  m2: { score: 'City 0–0 Athletic', lineups: 'Kowalski, Adeyemi, Lund against Ferreira, Doyle, Nakamura', comment: '5′ Kick-off at the City Ground.', stats: 'Possession 48% – 52%' },
}

function Chart({ stats }: { stats: Solution.Stats }) {
  return <p>Possession {stats.possession[0]}% – {stats.possession[1]}%</p>
}

/** A server that answers each request after the time it is given, and notes when it was asked. */
function fakeServer(times: Times, { commentaryFails = false } = {}) {
  const asked: { what: string; at: number }[] = []
  const later = <T,>(what: string, ms: number, value: T, fails = false) => {
    asked.push({ what, at: performance.now() })
    return new Promise<T>((resolve, reject) => setTimeout(() => (fails ? reject(new Error(`${what} failed`)) : resolve(value)), ms))
  }
  const server = {
    times, asked,
    when: (what: string) => asked.find((a) => a.what === what)?.at,
    fetchScore: (id: string) => later(`score ${id}`, server.times.score, id === 'm1'
      ? { home: 'Rovers', away: 'United', homeGoals: 2, awayGoals: 1 }
      : { home: 'City', away: 'Athletic', homeGoals: 0, awayGoals: 0 }),
    fetchLineups: (id: string) => later(`lineups ${id}`, server.times.lineups, id === 'm1'
      ? { home: ['Okafor', 'Byrne', 'Silva'], away: ['Hughes', 'Tanaka', 'Moreau'] }
      : { home: ['Kowalski', 'Adeyemi', 'Lund'], away: ['Ferreira', 'Doyle', 'Nakamura'] }),
    fetchCommentary: (id: string) => later(`commentary ${id}`, server.times.commentary, id === 'm1'
      ? [{ minute: 12, text: 'Silva scores for Rovers.' }]
      : [{ minute: 5, text: 'Kick-off at the City Ground.' }], commentaryFails),
    fetchStats: (id: string) => later(`stats ${id}`, server.times.stats, id === 'm1'
      ? { possession: [55, 45] as [number, number], shots: [9, 6] as [number, number] }
      : { possession: [48, 52] as [number, number], shots: [3, 4] as [number, number] }),
    loadChart: () => later('chart code', server.times.chart, { default: Chart }),
  }
  return server
}

/** A render or a click that starts loading must happen inside an awaited act. Otherwise React may never show what arrives. */
const inAct = (work: () => void) => act(async () => { work() })

export default function checks({ createMatchPage }: typeof Solution): Check[] {
  async function setUp(tools: CheckTools, times: Times, options?: { commentaryFails?: boolean }) {
    const server = fakeServer(times, options)
    const MatchPage = createMatchPage(server)
    await inAct(() => tools.render(<MatchPage matches={matches} />))
    /** Waits until `ready` is true, for at most a second, and says whether it is. */
    async function until(ready: () => boolean) {
      for (const started = performance.now(); !ready() && performance.now() - started < 1000;) await tools.settle()
      return ready()
    }
    async function open(title: string) {
      const button = tools.screen.queryByRole('button', { name: title })
      if (button) await inAct(() => button.click())
    }
    const busy = () => tools.screen.queryByRole('navigation', { name: 'Matches' })?.getAttribute('aria-busy') === 'true'
    return { server, until, open, busy }
  }

  return [
    {
      name: 'Shows the score and the line-ups together',
      async run(tools) {
        const { until } = await setUp(tools, { ...quick, lineups: 150 })
        let apart = false
        const both = await until(() => {
          if (tools.shown(text.m1.score) !== tools.shown(text.m1.lineups)) apart = true
          return tools.shown(text.m1.score) && tools.shown(text.m1.lineups)
        })
        tools.expect(both, `The page should show “${text.m1.score}” and “${text.m1.lineups}”.`)
        tools.expect(!apart, 'The score appeared before the line-ups. They describe one match: let them wait in the same Suspense boundary, and appear together.')
      },
    },
    {
      name: 'Starts loading the commentary and the statistics with the score',
      async run(tools) {
        const { server, until } = await setUp(tools, { ...quick, score: 150, lineups: 150 })
        await until(() => tools.shown(text.m1.comment))
        const score = server.when('score m1') ?? Infinity
        const late = ['commentary m1', 'stats m1'].filter((what) => (server.when(what) ?? Infinity) - score > 50)
        tools.expect(late.length === 0, `The server was asked for the ${late.map((w) => w.split(' ')[0]).join(' and the ')} only after the score had arrived. Start every load of the match at once, where the match is opened, and hand the promises down.`)
      },
    },
    {
      name: 'Loads the chart’s code at the same time as its data',
      async run(tools) {
        const { server, until } = await setUp(tools, { ...quick, stats: 150, chart: 150 })
        await until(() => tools.shown(text.m1.stats))
        const code = server.when('chart code') ?? Infinity
        const data = server.when('stats m1') ?? Infinity
        tools.expect(Math.abs(code - data) <= 50, code === Infinity
          ? 'The chart’s code was never loaded. Show the statistics with the chart from loadChart.'
          : `The chart’s code was asked for ${Math.round(code - data)} ms after its data. A lazy component starts loading its code only when it first renders: start it yourself where the data starts.`)
      },
    },
    {
      name: 'A failed commentary says so in its place, and the score stays',
      async run(tools) {
        const { until } = await setUp(tools, quick, { commentaryFails: true })
        const said = await until(() => tools.screen.queryAllByRole('alert').length > 0)
        const message = tools.screen.queryAllByRole('alert').map((a) => a.textContent).join(' ')
        tools.expect(said && /commentary/i.test(message), `The commentary failed, and the page says “${message}”. Say in role="alert" that the commentary could not be loaded.`)
        const kept = await until(() => tools.shown(text.m1.score) && tools.shown(text.m1.stats))
        tools.expect(kept, 'The commentary failed, and the score or the statistics went with it. Give each part that loads on its own an error boundary of its own.')
      },
    },
    {
      name: 'A new match keeps the old one on screen, marked as busy',
      async run(tools) {
        const { server, until, open, busy } = await setUp(tools, quick)
        await until(() => tools.shown(text.m1.comment) && tools.shown(text.m1.stats))
        server.times = { ...quick, score: 200, lineups: 200 }
        await open('City v Athletic')
        for (let i = 0; i < 4; i++) await tools.settle()
        tools.expect(tools.shown(text.m1.score), 'While the next match loaded, the score of the last one disappeared. Change the match in a transition, so that React keeps what is on screen.')
        tools.expect(busy(), 'While the next match loads, mark the list of matches with aria-busy="true", from isPending.')
        tools.expect(await until(() => tools.shown(text.m2.score)), `Then the page should show “${text.m2.score}”.`)
      },
    },
    {
      name: 'Shows the new score without waiting for its commentary',
      async run(tools) {
        const { server, until, open } = await setUp(tools, quick)
        await until(() => tools.shown(text.m1.comment) && tools.shown(text.m1.stats))
        server.times = { ...quick, commentary: 500 }
        await open('City v Athletic')
        const shown = await until(() => tools.shown(text.m2.score))
        const waiting = tools.shown('Loading the commentary…')
        const old = tools.shown(text.m1.comment)
        tools.expect(shown && waiting && !old, old
          ? 'The commentary of the last match stayed under the new score.'
          : 'The new score waited for its commentary. A transition waits for every boundary already on screen: give the commentary’s boundary a key from the match, so that it is a new one, and says “Loading the commentary…”.')
      },
    },
    {
      name: 'Shows the commentary without waiting for the statistics',
      async run(tools) {
        const { until } = await setUp(tools, { ...quick, stats: 300 })
        await until(() => tools.shown(text.m1.comment))
        tools.expect(tools.shown(text.m1.comment) && !tools.shown(text.m1.stats), 'The commentary waited for the statistics. They load on their own: give each its own Suspense boundary.')
      },
    },
  ]
}
