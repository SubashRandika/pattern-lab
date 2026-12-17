import { expect, test } from 'vitest'
import { failedChecks } from '@/test/run-checks'
import * as solution from './samples/challenge/solution/pill'
import checks from './samples/challenge/spec'
import * as starter from './samples/challenge/starter/pill'
import * as keepsTheRef from './samples/challenge/wrong/keeps-the-ref'
import * as losesTheLook from './samples/challenge/wrong/loses-the-look'
import * as makesItInside from './samples/challenge/wrong/makes-it-inside'
import * as passesAsOn from './samples/challenge/wrong/passes-as-on'
import * as sendsTheForm from './samples/challenge/wrong/sends-the-form'

const names = checks(solution).map((c) => c.name)
const [chosen, , , look, ref, form, same] = names

test('the solution passes every check', async () => expect(await failedChecks(checks(solution))).toEqual([]))
test('the starter chooses the element itself', async () =>
  expect(await failedChecks(checks(starter as unknown as typeof solution))).toEqual(names.filter((name) => name !== same)))

test.each([
  ['gives `as` to the element', passesAsOn, [chosen]],
  ['lets a class of the page replace the look', losesTheLook, [look]],
  ['keeps the ref for itself', keepsTheRef, [ref]],
  ['forgets the type of a button', sendsTheForm, [form]],
  ['makes the component while it renders', makesItInside, [same]],
])('a solution that %s fails for that reason', async (_, wrong, expected) => expect(await failedChecks(checks(wrong))).toEqual(expected))
