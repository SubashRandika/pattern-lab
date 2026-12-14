import { expect, test } from 'vitest'
import { failedChecks } from '@/test/run-checks'
import * as solution from './samples/challenge/solution/log'
import checks from './samples/challenge/spec'
import * as starter from './samples/challenge/starter/log'
import * as everyLine from './samples/challenge/wrong/every-line'
import * as indexKeys from './samples/challenge/wrong/index-keys'
import * as lastLineMissing from './samples/challenge/wrong/last-line-missing'
import * as noPlace from './samples/challenge/wrong/no-place'
import * as shortList from './samples/challenge/wrong/short-list'

const [first, few, scrolled, tall, place, pinned, end] = checks(solution).map((c) => c.name)

test('the solution passes every check', async () => expect(await failedChecks(checks(solution))).toEqual([]), 20_000)
test('the starter shows only the first 50 lines', async () => expect(await failedChecks(checks(starter))).toEqual([few, scrolled, tall, place, end]), 20_000)

test.each([
  ['draws every line', everyLine, [few]],
  ['keys the rows by their place in the window', indexKeys, [pinned]],
  ['never reaches the last line', lastLineMissing, [end]],
  ['does not say where each line is', noPlace, [place]],
  ['leaves the list as short as the window', shortList, [tall]],
])('a solution that %s fails for that reason', async (_, wrong, expected) => expect(await failedChecks(checks(wrong))).toEqual(expected), 20_000)

test('every check has a name of its own', () => expect(new Set([first, few, scrolled, tall, place, pinned, end]).size).toBe(7))
