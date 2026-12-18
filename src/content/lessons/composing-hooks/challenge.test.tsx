import { expect, test } from 'vitest'
import { failedChecks } from '@/test/run-checks'
import * as solution from './samples/challenge/solution/draft'
import checks from './samples/challenge/spec'
import * as starter from './samples/challenge/starter/draft'
import * as restartsForEachNewFunction from './samples/challenge/wrong/restarts-for-each-new-function'
import * as savesWithoutAConnection from './samples/challenge/wrong/saves-without-a-connection'
import * as stopsWarningWhileSaving from './samples/challenge/wrong/stops-warning-while-saving'
import * as waitsFromTheFirstLetter from './samples/challenge/wrong/waits-from-the-first-letter'
import * as warnsWheneverThereIsText from './samples/challenge/wrong/warns-whenever-there-is-text'

const names = checks(solution).map((c) => c.name)
const [pause, clock, connection, warns, quiet, untilSaved] = names

test('the solution passes every check', async () => expect(await failedChecks(checks(solution))).toEqual([]), 30_000)
test('the starter saves after a pause, never warns, and leaves nothing behind', async () => expect(await failedChecks(checks(starter))).toEqual([clock, connection, warns, untilSaved]), 30_000)

test.each([
  ['waits from the first letter', waitsFromTheFirstLetter, [pause]],
  ['starts the wait again for each new function', restartsForEachNewFunction, [clock]],
  ['saves without a connection', savesWithoutAConnection, [connection]],
  ['warns whenever there is text', warnsWheneverThereIsText, [quiet]],
  ['stops warning while it saves', stopsWarningWhileSaving, [untilSaved]],
])('a solution that %s fails for that reason', async (_, wrong, expected) => expect(await failedChecks(checks(wrong))).toEqual(expected), 30_000)
