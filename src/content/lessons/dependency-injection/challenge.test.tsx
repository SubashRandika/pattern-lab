import { act, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, test, vi } from 'vitest'
import { failedChecks } from '@/test/run-checks'
import checks from './samples/challenge/spec'
import * as solution from './samples/challenge/solution/labels'
import { App } from './samples/challenge/starter/app'
import * as starter from './samples/challenge/starter/labels'
import * as connectsEveryRender from './samples/challenge/wrong/connects-every-render'
import * as countsOnlyOnce from './samples/challenge/wrong/counts-only-once'
import * as eachPartConnects from './samples/challenge/wrong/each-part-connects'
import * as keepsTheFirstPrinter from './samples/challenge/wrong/keeps-the-first-printer'
import * as neverCloses from './samples/challenge/wrong/never-closes'
import * as paperByDefault from './samples/challenge/wrong/paper-by-default'
import * as printsOnPaper from './samples/challenge/wrong/prints-on-paper'

const names = checks(solution).map((c) => c.name)
const [label, left, share, again, other, closed, complains] = names

test('the solution passes every check', async () => expect(await failedChecks(checks(solution))).toEqual([]))
test('the starter passes none', async () => expect(await failedChecks(checks(starter))).toEqual(names))
test('there are seven checks', () => expect(names).toHaveLength(7))

test.each([
  ['prints on paper', printsOnPaper, [label, other]],
  ['counts only once', countsOnlyOnce, [left]],
  ['connects for each part', eachPartConnects, [share]],
  ['connects at every render', connectsEveryRender, [again]],
  ['keeps the first printer', keepsTheFirstPrinter, [other, closed]],
  ['never closes', neverCloses, [closed]],
  ['has the paper printer as default', paperByDefault, [complains]],
])('a solution that %s fails for that reason', async (_, wrong, expected) => expect(await failedChecks(checks(wrong as typeof solution))).toEqual(expected))

test('the preview of the starter shows the problem: practice prints on paper', async () => {
  const log = vi.spyOn(console, 'log').mockImplementation(() => {})
  render(<App />)
  await act(async () => {})
  expect(screen.getByRole('heading')).toHaveTextContent('Practice: no paper')
  await userEvent.click(screen.getByRole('button', { name: 'Print Brie' }))
  expect(log).toHaveBeenCalledWith('Office printer: Brie')
  log.mockRestore()
})
