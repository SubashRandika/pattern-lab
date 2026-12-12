import { expect, test } from 'vitest'
import { failedChecks } from '@/test/run-checks'
import * as solution from './samples/challenge/solution/card'
import checks from './samples/challenge/spec'
import * as starter from './samples/challenge/starter/card'
import * as firstChildOnly from './samples/challenge/wrong/first-child-only'
import * as noAria from './samples/challenge/wrong/no-aria'
import * as removesContent from './samples/challenge/wrong/removes-content'
import * as sharedState from './samples/challenge/wrong/shared-state'
import * as startsHidden from './samples/challenge/wrong/starts-hidden'

const [, everything, connected, hides, aria, keeps, nested] = checks(solution).map((c) => c.name)

test('the solution passes every check', async () => expect(await failedChecks(checks(solution))).toEqual([]))
test('the starter only shows the title', async () => expect(await failedChecks(checks(starter as unknown as typeof solution))).toEqual([everything, connected, hides, aria, keeps, nested]))

test.each([
  ['removes the content', removesContent, [keeps]],
  ['says nothing to screen readers', noAria, [aria]],
  ['starts hidden', startsHidden, [everything, connected, hides, nested]],
  ['shows only the first part', firstChildOnly, [everything, connected, nested]],
  ['shares its state between cards', sharedState, [nested]],
])('a solution that %s fails for that reason', async (_, wrong, expected) => expect(await failedChecks(checks(wrong))).toEqual(expected))
