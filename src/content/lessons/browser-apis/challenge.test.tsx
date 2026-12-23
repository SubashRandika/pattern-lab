import { render, screen } from '@testing-library/react'
import { expect, test } from 'vitest'
import { failedChecks } from '@/test/run-checks'
import checks from './samples/challenge/spec'
import * as solution from './samples/challenge/solution/long-read'
import { App } from './samples/challenge/starter/app'
import * as starter from './samples/challenge/starter/long-read'
import * as cancelIsAFailure from './samples/challenge/wrong/cancel-is-a-failure'
import * as neverStops from './samples/challenge/wrong/never-stops'
import * as noWayRound from './samples/challenge/wrong/no-way-round'
import * as observerAtEveryRender from './samples/challenge/wrong/observer-at-every-render'
import * as watchesOnlyTheFirst from './samples/challenge/wrong/watches-only-the-first'

const [marks, later, once, leaves, share, copies, cancel] = checks(solution).map((c) => c.name)

test('the solution passes every check', { timeout: 30_000 }, async () => expect(await failedChecks(checks(solution))).toEqual([]))
test('the starter, with an observer in an effect and a bare share, passes only three', { timeout: 30_000 }, async () =>
  expect(await failedChecks(checks(starter))).toEqual([later, leaves, copies, cancel]))

test.each([
  ['watches only the sections that are there at first', watchesOnlyTheFirst, [later]],
  ['makes an observer at every render', observerAtEveryRender, [once]],
  ['never stops watching', neverStops, [leaves]],
  ['calls share where there is none', noWayRound, [copies]],
  ['shows a closed share sheet as a failure', cancelIsAFailure, [cancel]],
])('a solution that %s fails for that reason', { timeout: 30_000 }, async (_, wrong, expected) => expect(await failedChecks(checks(wrong))).toEqual(expected))

test('every check has a name of its own', () => expect(new Set([marks, later, once, leaves, share, copies, cancel]).size).toBe(7))

test('the preview of the challenge renders App from app.tsx, which loads the sections after the page', async () => {
  const { IntersectionObserver: real } = window
  window.IntersectionObserver = class { observe() {} unobserve() {} disconnect() {} takeRecords() { return [] } } as unknown as typeof IntersectionObserver
  render(<App />)
  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('What the bees know')
  expect(await screen.findByRole('link', { name: 'Maps in a small brain' }, { timeout: 2000 })).toBeInTheDocument()
  window.IntersectionObserver = real
})
