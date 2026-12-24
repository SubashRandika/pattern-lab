import { render, screen } from '@testing-library/react'
import { expect, test } from 'vitest'
import { failedChecks } from '@/test/run-checks'
import checks from './samples/challenge/spec'
import * as solution from './samples/challenge/solution/machine-tag'
import { App } from './samples/challenge/starter/app'
import * as starter from './samples/challenge/starter/machine-tag'
import * as choicesInTheHtml from './samples/challenge/wrong/choices-in-the-html'
import * as dropsTheRest from './samples/challenge/wrong/drops-the-rest'
import * as everyBrokenOne from './samples/challenge/wrong/every-broken-one-stands-out'
import * as forgetsWashing from './samples/challenge/wrong/forgets-washing'
import * as noDefaults from './samples/challenge/wrong/has-no-defaults'
import * as onlyColour from './samples/challenge/wrong/only-the-colour-says-it'
import * as pageReplaces from './samples/challenge/wrong/the-page-replaces-the-look'
import * as writesUndefined from './samples/challenge/wrong/writes-undefined'

const names = checks(solution).map((c) => c.name)
const [state, words, defaults, together, page, html, rest] = names

test('the solution passes every check', async () => expect(await failedChecks(checks(solution))).toEqual([]))
test('the starter passes two: it is free and medium, and hands on the rest', async () => expect(await failedChecks(checks(starter as unknown as typeof solution))).toEqual([state, words, together, page, html]))
test('there are seven checks', () => expect(names).toHaveLength(7))

test.each([
  ['forgets washing', forgetsWashing, [state, page]],
  ['says it with a colour only', onlyColour, [words]],
  ['has no defaults', noDefaults, [defaults]],
  ['makes every broken one stand out', everyBrokenOne, [together]],
  ['lets the page replace the look', pageReplaces, [page]],
  ['writes undefined', writesUndefined, [defaults, page]],
  ['leaves the choices in the HTML', choicesInTheHtml, [html]],
  ['drops the rest', dropsTheRest, [rest]],
])('a solution that %s fails for that reason', async (_, wrong, expected) => expect(await failedChecks(checks(wrong as typeof solution))).toEqual(expected))

test('the preview of the starter shows the problem: a broken machine looks as if it is washing', () => {
  render(<App />)
  expect(screen.getByText('Machine 3')).toHaveClass('tag', 'state-washing')
  expect(screen.getByText('Machine 3')).not.toHaveClass('state-broken')
})
