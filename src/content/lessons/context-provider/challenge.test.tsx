import { expect, test } from 'vitest'
import { failedChecks } from '@/test/run-checks'
import * as solution from './samples/challenge/solution/site'
import checks from './samples/challenge/spec'
import * as starter from './samples/challenge/starter/site'
import * as changesInPlace from './samples/challenge/wrong/changes-in-place'
import * as forgetsTheFooter from './samples/challenge/wrong/forgets-the-footer'
import * as noDefault from './samples/challenge/wrong/no-default'
import * as readsItsOwnValue from './samples/challenge/wrong/reads-its-own-value'
import * as silentSwitch from './samples/challenge/wrong/silent-switch'
import * as stateInTheSite from './samples/challenge/wrong/state-in-the-site'

const [english, german, pressed, preview, alone, onlyReaders, deep] = checks(solution).map((c) => c.name)

test('the solution passes every check', async () => expect(await failedChecks(checks(solution))).toEqual([]))
// The starter passes props instead, so its components have other types. The checks only use them as components.
test('the starter passes props, and forgets the footer', async () => expect(await failedChecks(checks(starter as unknown as typeof solution))).toEqual([german, pressed, alone, onlyReaders, deep]))

test.each([
  ['keeps the state in Site', stateInTheSite, [onlyReaders, deep]],
  ['reads the value it provides', readsItsOwnValue, [preview]],
  ['changes a shared object in place', changesInPlace, [german, pressed, preview, deep]],
  ['has no default language', noDefault, [alone]],
  ['forgets the footer', forgetsTheFooter, [german]],
  ['shows the language only by colour', silentSwitch, [pressed]],
])('a solution that %s fails for that reason', async (_, wrong, expected) => expect(await failedChecks(checks(wrong))).toEqual(expected))

test('every check has a name of its own', () => expect(new Set([english, german, pressed, preview, alone, onlyReaders, deep]).size).toBe(7))
