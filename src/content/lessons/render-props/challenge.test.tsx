import { expect, test } from 'vitest'
import { failedChecks } from '@/test/run-checks'
import * as solution from './samples/challenge/solution/data-list'
import checks from './samples/challenge/spec'
import * as starter from './samples/challenge/starter/data-list'
import * as earlyCall from './samples/challenge/wrong/early-call'
import * as innerComponent from './samples/challenge/wrong/inner-component'
import * as noEmpty from './samples/challenge/wrong/no-empty'
import * as oldAnswers from './samples/challenge/wrong/old-answers'
import * as silentFailure from './samples/challenge/wrong/silent-failure'

const names = checks(solution).map((c) => c.name)
const [loading, , empty, fails, onlyItems, keeps, late] = names

test('the solution passes every check', async () => expect(await failedChecks(checks(solution))).toEqual([]))
test('the starter only draws items', async () => expect(await failedChecks(checks(starter as unknown as typeof solution))).toEqual([loading, empty, fails, onlyItems, keeps, late]))

test.each([
  ['lets old answers win', oldAnswers, [late]],
  ['forgets the empty list', noEmpty, [empty, onlyItems]],
  ['hides a failure', silentFailure, [fails]],
  ['makes a component inside a component', innerComponent, [keeps]],
  ['calls the function too early', earlyCall, [onlyItems]],
])('a solution that %s fails only for that reason', async (_, wrong, expected) => expect(await failedChecks(checks(wrong))).toEqual(expected))

