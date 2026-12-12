import { expect, test } from 'vitest'
import { failedChecks } from '@/test/run-checks'
import * as solution from './samples/challenge/solution/tag-input'
import checks from './samples/challenge/spec'
import * as starter from './samples/challenge/starter/tag-input'
import * as addsNothing from './samples/challenge/wrong/adds-nothing'
import * as alwaysRemoves from './samples/challenge/wrong/always-removes'
import * as buttonSends from './samples/challenge/wrong/button-sends'
import * as hidesTheClick from './samples/challenge/wrong/hides-the-click'
import * as keepsTheText from './samples/challenge/wrong/keeps-the-text'
import * as sendsTheForm from './samples/challenge/wrong/sends-the-form'

const [, empties, enter, ignores, button, hears, backspace] = checks(solution).map((c) => c.name)

test('the solution passes every check', async () => expect(await failedChecks(checks(solution))).toEqual([]))
test('the starter only adds', async () => expect(await failedChecks(checks(starter))).toEqual([empties, enter, ignores, button, hears, backspace]))

test.each([
  ['lets Enter send the form', sendsTheForm, [enter]],
  ['lets the × send the form', buttonSends, [button]],
  ['stops the click on its way up', hidesTheClick, [hears]],
  ['keeps the text in the field', keepsTheText, [empties]],
  ['adds a tag without a word', addsNothing, [ignores]],
  ['removes a tag while there is text', alwaysRemoves, [backspace]],
])('a solution that %s fails for that reason', async (_, wrong, expected) => expect(await failedChecks(checks(wrong))).toEqual(expected))
