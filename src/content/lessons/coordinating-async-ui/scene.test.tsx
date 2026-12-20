import { createRoot } from 'react-dom/client'
import { expect, test, vi } from 'vitest'
import { MatchPage } from './samples/match-page'
import { server } from './samples/match-data'

vi.setConfig({ testTimeout: 15_000 })
const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

test('the page appears as the visualization says: together, then about 0.3 s apart, and a new match in a transition', async () => {
  // React shows newly loaded parts about 0.3 s apart, between tasks, which act hides: this renders as a browser does.
  const act = globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }
  act.IS_REACT_ACT_ENVIRONMENT = false
  const host = document.body.appendChild(document.createElement('div'))
  const root = createRoot(host)
  const shown = () => [...host.querySelectorAll('h2, p, li')].filter((e) => !e.closest('[style*="display: none"]')).map((e) => e.textContent)
  const started = performance.now()
  const at = () => performance.now() - started
  root.render(<MatchPage />)

  // Everything starts.
  await wait(20)
  expect(server.asked).toEqual(['chart code', 'score m1', 'lineups m1', 'commentary m1', 'stats m1'])
  expect(shown()).toEqual(['Loading the match…'])

  // 0.5 s: the score and the line-ups, together.
  while (!shown().includes('Rovers 2–1 United') && at() < 2000) await wait(5)
  expect(at()).toBeGreaterThanOrEqual(480)
  expect(at()).toBeLessThan(650)
  expect(shown()).toEqual(['Rovers 2–1 United', 'Okafor, Byrne, Silva against Hughes, Tanaka, Moreau', 'Loading the commentary…', 'Loading the statistics…'])
  const together = at()

  // 0.8 s: the statistics, about 0.3 s later.
  while (!shown().includes('Possession 55% – 45%') && at() < 2000) await wait(5)
  expect(at() - together).toBeGreaterThanOrEqual(250)
  expect(shown()).toContain('Loading the commentary…')
  const statistics = at()

  // 1.1 s: the commentary, about 0.3 s after that.
  while (!shown().includes('12′ Silva scores for Rovers.') && at() < 2000) await wait(5)
  expect(at() - statistics).toBeGreaterThanOrEqual(250)

  // Another match: four new requests, the old match on screen, the list busy.
  server.asked.length = 0
  ;[...host.querySelectorAll('button')].find((b) => b.textContent?.trim() === 'City v Athletic')!.click()
  await wait(50)
  expect(server.asked).toEqual(['score m2', 'lineups m2', 'commentary m2', 'stats m2'])
  expect(shown()).toContain('Rovers 2–1 United')
  expect(host.querySelector('nav')).toHaveAttribute('aria-busy', 'true')

  // The new match: score and line-ups, and new parts that say they are loading.
  await wait(550)
  expect(shown()).toEqual(['City 0–0 Athletic', 'Kowalski, Adeyemi, Lund against Ferreira, Doyle, Nakamura', 'Loading the commentary…', 'Loading the statistics…'])

  root.unmount()
  host.remove()
  act.IS_REACT_ACT_ENVIRONMENT = true
})
