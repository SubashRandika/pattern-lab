import { render, screen } from '@testing-library/react'
import { expect, test } from 'vitest'
import { failedChecks } from '@/test/run-checks'
import checks from './samples/challenge/spec'
import * as solution from './samples/challenge/solution/code-field'
import { App } from './samples/challenge/starter/app'
import * as starter from './samples/challenge/starter/code-field'
import * as clearLeavesTheFocus from './samples/challenge/wrong/clear-leaves-the-focus'
import * as emptiesTheElements from './samples/challenge/wrong/empties-the-elements'
import * as emptyList from './samples/challenge/wrong/empty-list'
import * as handsOutTheGroup from './samples/challenge/wrong/hands-out-the-group'
import * as searchesThePage from './samples/challenge/wrong/searches-the-page'

const [, firstBox, firstEmpty, newCode, , onlyTwo, twoFields] = checks(solution).map((c) => c.name)

test('the solution passes every check', { timeout: 30_000 }, async () => expect(await failedChecks(checks(solution))).toEqual([]))
test('the starter fails four', { timeout: 30_000 }, async () =>
  expect(await failedChecks(checks(starter))).toEqual([firstBox, firstEmpty, onlyTwo, twoFields]))

test.each([
  ['leaves the focus where it was', clearLeavesTheFocus, [firstBox]],
  ['keeps the first render’s digits', emptyList, [firstEmpty]],
  ['empties the elements and not the state', emptiesTheElements, [newCode]],
  ['hands out the group too', handsOutTheGroup, [onlyTwo]],
  ['searches the whole page for its boxes', searchesThePage, [twoFields]],
])('a solution that %s fails for that reason', { timeout: 30_000 }, async (_, wrong, expected) => expect(await failedChecks(checks(wrong))).toEqual(expected))

test('the preview of the challenge renders App from app.tsx: three lockers and four boxes', () => {
  render(<App />)
  expect(screen.getAllByRole('button', { name: /^Locker/ })).toHaveLength(3)
  expect(screen.getAllByRole('textbox')).toHaveLength(4)
})
