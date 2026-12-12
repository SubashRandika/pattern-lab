import { expect, test } from 'vitest'
import { failedChecks } from '@/test/run-checks'
import * as solution from './samples/challenge/solution/booking'
import checks from './samples/challenge/spec'
import * as starter from './samples/challenge/starter/booking'
import * as forgetsOnFailure from './samples/challenge/wrong/forgets-on-failure'
import * as onlyPlaceholders from './samples/challenge/wrong/only-placeholders'
import * as onlyTheButton from './samples/challenge/wrong/only-the-button'
import * as sendsText from './samples/challenge/wrong/sends-text'
import * as sendsTwice from './samples/challenge/wrong/sends-twice'
import * as silentFailure from './samples/challenge/wrong/silent-failure'

const [labels, sends, enter, once, booked, failed, kept] = checks(solution).map((c) => c.name)

test('the solution passes every check', async () => expect(await failedChecks(checks(solution))).toEqual([]))
test('the starter fails every check', async () => expect(await failedChecks(checks(starter))).toEqual([labels, sends, enter, once, booked, failed, kept]))

test.each([
  ['has placeholders and no labels', onlyPlaceholders, [labels]],
  ['sends the guests as a text', sendsText, [sends]],
  ['has no form', onlyTheButton, [enter]],
  ['sends every click', sendsTwice, [once]],
  ['says nothing about a failure', silentFailure, [failed]],
  ['forgets everything after a failure', forgetsOnFailure, [kept]],
])('a solution that %s fails for that reason', async (_, wrong, expected) => expect(await failedChecks(checks(wrong))).toEqual(expected))
