import { expect, test } from 'vitest'
import { failedChecks } from '@/test/run-checks'
import * as solution from './samples/challenge/solution/size-picker'
import checks from './samples/challenge/spec'
import * as starter from './samples/challenge/starter/size-picker'
import * as copiesValue from './samples/challenge/wrong/copies-value'
import * as emptyIsNothing from './samples/challenge/wrong/empty-is-nothing'
import * as firstValueOnly from './samples/challenge/wrong/first-value-only'
import * as noDefault from './samples/challenge/wrong/no-default'
import * as silentWhenControlled from './samples/challenge/wrong/silent-when-controlled'

const [starts, , reports, shows, follows, refuses, empty] = checks(solution).map((c) => c.name)

test('the solution passes every check', async () => expect(await failedChecks(checks(solution))).toEqual([]))
test('the starter only works on its own', async () => expect(await failedChecks(checks(starter as typeof solution))).toEqual([shows, follows, refuses, empty]))

test.each([
  ['takes an empty value for no value', emptyIsNothing, [empty]],
  ['copies the value with an effect', copiesValue, [refuses, empty]],
  ['reads the value only once', firstValueOnly, [follows, refuses, empty]],
  ['says nothing when it is controlled', silentWhenControlled, [reports]],
  ['forgets the default value', noDefault, [starts]],
])('a solution that %s fails for that reason', async (_, wrong, expected) => expect(await failedChecks(checks(wrong as typeof solution))).toEqual(expected))
