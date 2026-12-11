import { expect, test } from 'vitest'
import { failedChecks } from '@/test/run-checks'
import * as solution from './samples/challenge/solution/accordion'
import checks from './samples/challenge/spec'
import * as starter from './samples/challenge/starter/accordion'
import * as cloneElement from './samples/challenge/wrong/clone-element'
import * as manyOpen from './samples/challenge/wrong/many-open'
import * as neverCloses from './samples/challenge/wrong/never-closes'
import * as noAria from './samples/challenge/wrong/no-aria'
import * as noGuards from './samples/challenge/wrong/no-guards'
import * as sharedState from './samples/challenge/wrong/shared-state'
import * as startsOpen from './samples/challenge/wrong/starts-open'

const names = checks(solution).map((c) => c.name)
const [closed, toggles, oneAtATime, aria, independent, wrapped, guards] = names

test('the solution passes every check', async () => expect(await failedChecks(checks(solution))).toEqual([]))
test('the starter fails every check', async () => expect(await failedChecks(checks(starter))).toEqual(names))

test.each([
  ['starts open', startsOpen, [closed, toggles, aria]],
  ['never closes', neverCloses, [toggles]],
  ['lets many open', manyOpen, [oneAtATime]],
  ['forgets aria-expanded', noAria, [aria]],
  ['shares state between accordions', sharedState, [independent]],
  ['uses cloneElement', cloneElement, [wrapped, guards]],
  ['has no guards', noGuards, [guards]],
])('a solution that %s fails for that reason', async (_, wrong, expected) => {
  const failed = await failedChecks(checks(wrong as typeof solution))
  for (const name of expected) expect(failed).toContain(name)
})
test('each single mistake is told apart from the others', async () => {
  expect(await failedChecks(checks(neverCloses))).toEqual([toggles])
  expect(await failedChecks(checks(manyOpen))).toEqual([oneAtATime])
  expect(await failedChecks(checks(noAria))).toEqual([aria])
  expect(await failedChecks(checks(noGuards))).toEqual([guards])
})
