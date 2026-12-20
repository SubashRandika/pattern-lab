import { type ReactNode, useState, useTransition } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest'

// Each test imports the samples again, so that the server's log and the chart's code start afresh.
async function load() {
  vi.resetModules()
  return {
    data: await import('./samples/match-data'),
    loads: await import('./samples/loads'),
    parts: await import('./samples/parts'),
    part: await import('./samples/part'),
    one: await import('./samples/match-1'),
    each: await import('./samples/match-2'),
    page: await import('./samples/match-page'),
    centre: await import('./samples/centre'),
    recap: await import('./samples/recap'),
    waitWrong: await import('./samples/mistake-wait-wrong'),
    waitRight: await import('./samples/mistake-wait-right'),
    chartWrong: await import('./samples/mistake-chart-wrong'),
    chartRight: await import('./samples/mistake-chart-right'),
    errorsWrong: await import('./samples/mistake-errors-wrong'),
    errorsRight: await import('./samples/mistake-errors-right'),
    questionKey: await import('./samples/question-key'),
    questionChain: await import('./samples/question-chain'),
  }
}

// React shows newly loaded parts about 0.3 s apart, between tasks, which act hides: these tests render as a browser does,
// with the server's real times. Each takes a second or two.
const act = globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }
vi.setConfig({ testTimeout: 15_000 })
const roots: Root[] = []
beforeEach(() => { act.IS_REACT_ACT_ENVIRONMENT = false })
afterEach(() => {
  for (const root of roots.splice(0)) root.unmount()
  act.IS_REACT_ACT_ENVIRONMENT = true
  document.body.innerHTML = ''
})

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

/** What the page shows: each heading, paragraph and comment that is not hidden. */
function shownIn(host: HTMLElement): string[] {
  return [...host.querySelectorAll('h2, p, li')].filter((e) => !e.closest('[style*="display: none"]')).map((e) => e.textContent ?? '')
}

/** Renders, and keeps what the page showed each time it changed, with the time. */
function watch(ui: ReactNode) {
  const host = document.body.appendChild(document.createElement('div'))
  const root = createRoot(host)
  roots.push(root)
  const started = performance.now()
  const seen: { at: number; shown: string[] }[] = []
  const observer = new MutationObserver(() => {
    const shown = shownIn(host)
    if (JSON.stringify(shown) !== JSON.stringify(seen.at(-1)?.shown)) seen.push({ at: performance.now() - started, shown })
  })
  observer.observe(host, { subtree: true, childList: true, characterData: true, attributes: true })
  root.render(ui)
  return {
    host, seen,
    now: () => shownIn(host),
    /** When the page first showed this text, in milliseconds after the render. */
    when: (text: string) => seen.find((s) => s.shown.includes(text))?.at ?? Infinity,
    press: (name: string) => [...host.querySelectorAll('button')].find((b) => b.textContent === name)!.click(),
  }
}

const score1 = 'Rovers 2–1 United'
const lineups1 = 'Okafor, Byrne, Silva against Hughes, Tanaka, Moreau'
const comment1 = '12′ Silva scores for Rovers.'
const stats1 = 'Possession 55% – 45%'
const score2 = 'City 0–0 Athletic'
const comment2 = '5′ Kick-off at the City Ground.'

describe('the problem', () => {
  test('one part for the whole page: nothing until the slowest part, at 0.9 s', async () => {
    const { one } = await load()
    const page = watch(<one.MatchPage />)
    await wait(800)
    expect(page.now()).toEqual(['Loading the match…'])
    await wait(400)
    expect(page.now()).toContain(score1)
    expect(page.now()).toContain(comment1)
  })

  test('one part for the whole page: a failed commentary takes everything with it', async () => {
    const { data, one } = await load()
    data.server.commentaryFails = true
    const page = watch(<one.MatchPage />)
    await wait(1200)
    expect(page.now()).toEqual(['The match could not be loaded.'])
  })

  test('a part for each: the score and the line-ups appear apart, and a new match brings back four loading messages', async () => {
    const { each } = await load()
    const page = watch(<each.MatchPage />)
    await wait(1300)
    expect(page.when(lineups1) - page.when(score1)).toBeGreaterThan(200)
    page.press('City v Athletic')
    await wait(50)
    expect(page.now()).toEqual(['Loading the score…', 'Loading the line-ups…', 'Loading the commentary…', 'Loading the statistics…'])
  })
})

describe('the plan', () => {
  test('every load of a match starts at once, the chart’s code too', async () => {
    const { data, page } = await load()
    watch(<page.MatchPage />)
    await wait(20)
    expect(data.server.asked).toEqual(['chart code', 'score m1', 'lineups m1', 'commentary m1', 'stats m1'])
  })

  test('the score and the line-ups appear together, then each later part about 0.3 s after the last', async () => {
    const { page } = await load()
    const p = watch(<page.MatchPage />)
    await wait(1400)
    expect(p.seen.some((s) => s.shown.includes(score1) !== s.shown.includes(lineups1))).toBe(false)
    const together = p.when(score1)
    const statistics = p.when(stats1)
    const commentary = p.when(comment1)
    expect(together).toBeGreaterThanOrEqual(480)
    expect(together).toBeLessThan(650)
    expect(statistics - together).toBeGreaterThanOrEqual(250) // ready at 0.7 s, shown 0.3 s after the score
    expect(commentary - statistics).toBeGreaterThanOrEqual(250) // ready at 0.9 s, shown 0.3 s after the statistics
  })

  test('a new match in a transition keeps the old one, marked busy, until the new score and line-ups are ready', async () => {
    const { page } = await load()
    const p = watch(<page.MatchPage />)
    await wait(1400)
    p.press('City v Athletic')
    await wait(100)
    expect(p.now()).toContain(score1)
    expect(p.host.querySelector('nav')).toHaveAttribute('aria-busy', 'true')
    await wait(500)
    expect(p.now()).toEqual([score2, 'Kowalski, Adeyemi, Lund against Ferreira, Doyle, Nakamura', 'Loading the commentary…', 'Loading the statistics…'])
    expect(p.host.querySelector('nav')).toHaveAttribute('aria-busy', 'false')
    expect(p.seen.some((s) => s.shown.includes(score2) && s.shown.includes(comment1))).toBe(false)
    await wait(700)
    expect(p.now()).toContain(comment2)
  })

  test('without the keys, the commentary already on screen makes the transition wait for the new one', async () => {
    const { loads, part, parts, data } = await load()
    function NoKeys() {
      const [match, setMatch] = useState(() => loads.loadMatch('m1'))
      const [, startTransition] = useTransition()
      return (
        <>
          {data.matches.map((m) => <button key={m.id} onClick={() => startTransition(() => setMatch(loads.loadMatch(m.id)))}>{m.title}</button>)}
          <part.Part name="match">
            <parts.Score score={match.score} />
            <part.Part name="commentary"><parts.Commentary comments={match.commentary} /></part.Part>
          </part.Part>
        </>
      )
    }
    const p = watch(<NoKeys />)
    await wait(1400)
    p.press('City v Athletic')
    await wait(600)
    expect(p.now()).toContain(score1)
    await wait(600)
    // The new score came only together with the new commentary, after 0.9 s, and never with a loading message.
    expect(p.seen.find((s) => s.shown.includes(score2))?.shown).toEqual([score2, comment2])
  })
})

describe('the match centre', () => {
  test('the statistics tab, hidden, is ready when chosen', async () => {
    const { centre } = await load()
    const p = watch(<centre.MatchCentre />)
    await wait(1400)
    expect(p.now()).not.toContain(stats1)
    p.press('Statistics')
    await wait(30)
    expect(p.now()).toContain(stats1)
    expect(p.now()).not.toContain(comment1)
  })
})

test('the recap shows the plan', async () => {
  const { recap } = await load()
  const p = watch(<recap.MatchPage />)
  await wait(1400)
  expect(p.now()).toEqual([score1, lineups1, comment1, '40′ Tanaka heads in for United.', stats1, 'Shots 9 – 6'])
})

describe('mistakes', () => {
  test('waiting on purpose: the score shows at 0.8 s instead of 0.5 s', async () => {
    const { waitWrong, waitRight } = await load()
    const wrong = watch(<waitWrong.MatchPage />)
    const right = watch(<waitRight.MatchPage />)
    await wait(1000)
    expect(right.when(score1)).toBeLessThan(650)
    expect(wrong.when(score1)).toBeGreaterThanOrEqual(780)
  })

  test('the chart’s code loads only after its data, and the statistics come at 1.3 s instead of 0.7 s', async () => {
    const { data, part, chartWrong, chartRight } = await load()
    const wrong = watch(<part.Part name="statistics"><chartWrong.Statistics stats={data.fetchStats('m1')} /></part.Part>)
    await wait(1500)
    expect(data.server.asked).toEqual(['stats m1', 'chart code'])
    expect(wrong.when(stats1)).toBeGreaterThanOrEqual(1250)

    data.server.asked.length = 0
    chartRight.preloadChart()
    const right = watch(<part.Part name="statistics"><chartRight.Statistics stats={data.fetchStats('m1')} /></part.Part>)
    await wait(900)
    expect(data.server.asked).toEqual(['chart code', 'stats m1'])
    expect(right.when(stats1)).toBeLessThan(850)
  })

  test('one error boundary for two parts: a failed commentary takes the statistics with it', async () => {
    const { data, errorsWrong, errorsRight } = await load()
    data.server.commentaryFails = true
    const wrong = watch(<errorsWrong.MatchPage />)
    const right = watch(<errorsRight.MatchPage />)
    await wait(1400)
    expect(wrong.now()).toEqual([score1, lineups1, 'The details could not be loaded.'])
    expect(right.now()).toEqual([score1, lineups1, 'The commentary could not be loaded.', stats1, 'Shots 9 – 6'])
  })
})

test('the question: a key on the page’s part brings back the loading message at every change', async () => {
  const { questionKey } = await load()
  const p = watch(<questionKey.MatchPage />)
  await wait(800)
  p.press('City v Athletic')
  await wait(50)
  expect(p.now()).toEqual(['Loading the match…'])
})

test('the question: a commentary rendered by the score is asked for only when the score has arrived', async () => {
  const { data, part, questionChain } = await load()
  const p = watch(<part.Part name="match"><questionChain.Score id="m1" /></part.Part>)
  await wait(100)
  expect(data.server.asked).toEqual(['score m1'])
  await wait(300)
  expect(data.server.asked).toEqual(['score m1', 'commentary m1'])
  await wait(1100)
  expect(p.when(comment1)).toBeGreaterThanOrEqual(1150)
})
