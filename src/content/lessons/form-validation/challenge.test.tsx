import { expect, test } from 'vitest'
import { failedChecks } from '@/test/run-checks'
import checks from './samples/challenge/spec'
import * as solution from './samples/challenge/solution/entry-form'
import * as starter from './samples/challenge/starter/entry-form'
import * as checksAtOnce from './samples/challenge/wrong/checks-at-once'
import * as keepsMessages from './samples/challenge/wrong/keeps-messages'
import * as noAgeRule from './samples/challenge/wrong/no-age-rule'
import * as noFocus from './samples/challenge/wrong/no-focus'
import * as notLinked from './samples/challenge/wrong/not-linked'

const [quietWhileTyping, checksWhenLeft, removesAtOnce, ageRule, linked, focusFirst, serverAnswer] = checks(solution).map((c) => c.name)

test('the solution passes every check', { timeout: 30_000 }, async () => expect(await failedChecks(checks(solution))).toEqual([]))
test('the starter checks only on Send, lists the messages apart, and says “Something went wrong.”', { timeout: 30_000 }, async () =>
  expect(await failedChecks(checks(starter))).toEqual([checksWhenLeft, removesAtOnce, ageRule, linked, focusFirst, serverAnswer]))

test.each([
  ['checks a field from the first letter', checksAtOnce, [quietWhileTyping]],
  ['keeps a message until the field is left again', keepsMessages, [removesAtOnce]],
  ['has no rule across fields', noAgeRule, [ageRule]],
  ['shows messages without linking them', notLinked, [linked]],
  ['leaves the focus on the button', noFocus, [focusFirst]],
])('a solution that %s fails for that reason', { timeout: 30_000 }, async (_, wrong, expected) => expect(await failedChecks(checks(wrong))).toEqual(expected))

test('every check has a name of its own', () => expect(new Set([quietWhileTyping, checksWhenLeft, removesAtOnce, ageRule, linked, focusFirst, serverAnswer]).size).toBe(7))
