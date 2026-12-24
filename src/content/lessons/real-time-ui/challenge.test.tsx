import { act, render, screen } from '@testing-library/react'
import { expect, test } from 'vitest'
import { failedChecks } from '@/test/run-checks'
import checks from './samples/challenge/spec'
import * as solution from './samples/challenge/solution/pass-screen'
import { App } from './samples/challenge/starter/app'
import * as starter from './samples/challenge/starter/pass-screen'
import * as addsEveryMessage from './samples/challenge/wrong/adds-every-message'
import * as copyReplacesAll from './samples/challenge/wrong/copy-replaces-all'
import * as ignoresTheVersion from './samples/challenge/wrong/ignores-the-version'
import * as liveTooEarly from './samples/challenge/wrong/live-too-early'
import * as loadsOnlyOnce from './samples/challenge/wrong/loads-only-once'
import * as neverStops from './samples/challenge/wrong/never-stops'
import * as oldCopySaysLive from './samples/challenge/wrong/old-copy-says-live'

const [, early, twice, older, afterBreak, live, leaves] = checks(solution).map((c) => c.name)

test('the solution passes every check', async () => expect(await failedChecks(checks(solution))).toEqual([]))
test('the starter passes only the first', async () => expect(await failedChecks(checks(starter))).toEqual([early, twice, older, afterBreak, live, leaves]))
test('there are seven checks', () => expect(checks(solution)).toHaveLength(7))

test.each([
  ['replaces everything with the copy', copyReplacesAll, [early]],
  ['adds every message', addsEveryMessage, [twice, older]],
  ['ignores which version is newer', ignoresTheVersion, [older]],
  ['loads only once', loadsOnlyOnce, [afterBreak]],
  ['says Live before the copy', liveTooEarly, [live]],
  ['lets an old copy say Live', oldCopySaysLive, [live]],
  ['never stops listening', neverStops, [leaves]],
])('a solution that %s fails for that reason', async (_, wrong, expected) => expect(await failedChecks(checks(wrong))).toEqual(expected))

test('the preview of the challenge renders App from app.tsx', async () => {
  render(<App />)
  await act(() => new Promise((resolve) => setTimeout(resolve, 900)))
  expect(screen.getByText('Soup, table 4')).toBeInTheDocument()
  expect(screen.getByRole('status')).toHaveTextContent('Live')
})
