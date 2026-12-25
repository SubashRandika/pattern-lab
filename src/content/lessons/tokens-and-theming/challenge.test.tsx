import { fireEvent, render, screen } from '@testing-library/react'
import { expect, test } from 'vitest'
import { failedChecks } from '@/test/run-checks'
import checks from './samples/challenge/spec'
import * as solution from './samples/challenge/solution/desk'
import { App } from './samples/challenge/starter/app'
import * as starter from './samples/challenge/starter/desk'
import * as onlyGoesDark from './samples/challenge/wrong/only-goes-dark'
import * as buttonStaysBlue from './samples/challenge/wrong/the-button-stays-blue'
import * as fieldStaysWhite from './samples/challenge/wrong/the-field-stays-white'
import * as foyerPinkButton from './samples/challenge/wrong/the-foyer-button-is-pink'
import * as foyerDarkWriting from './samples/challenge/wrong/the-foyer-keeps-dark-writing'
import * as hintFaintByDay from './samples/challenge/wrong/the-hint-is-faint-by-day'
import * as menuAlwaysDark from './samples/challenge/wrong/the-menu-is-always-dark'
import * as menuStaysWhite from './samples/challenge/wrong/the-menu-stays-white'

const names = checks(solution).map((c) => c.name)
const [, back, button, menu, foyer, field, hint] = names

test('the solution passes every check', async () => expect(await failedChecks(checks(solution))).toEqual([]))
test('the starter passes two: the desk itself changes, and nothing else does', async () => expect(await failedChecks(checks(starter))).toEqual([button, menu, foyer, field, hint]))
test('there are seven checks', () => expect(names).toHaveLength(7))

test.each([
  ['never gets light again', onlyGoesDark, [back]],
  ['makes the token of the button once', buttonStaysBlue, [button]],
  ['leaves the menu without a theme', menuStaysWhite, [menu]],
  ['gives the menu a fixed theme', menuAlwaysDark, [menu]],
  ['does not say the colour of the writing again', foyerDarkWriting, [foyer]],
  ['makes the token of the button for the dark only', foyerPinkButton, [foyer]],
  ['forgets color-scheme', fieldStaysWhite, [field]],
  ['uses the hint of the dark theme by day', hintFaintByDay, [hint]],
])('a solution that %s fails for that reason', async (_, wrong, expected) => expect(await failedChecks(checks(wrong))).toEqual(expected))

test('the preview of the starter shows the problem: a dark desk with a white menu', () => {
  render(<App />)
  fireEvent.click(screen.getByRole('button', { name: 'Lamps' }))
  fireEvent.click(screen.getByRole('button', { name: 'Dark' }))
  expect(screen.getByRole('heading').parentElement).toHaveStyle({ backgroundColor: 'rgb(11, 13, 18)' })
  expect(screen.getByRole('group', { name: 'Lamps' })).toHaveStyle({ backgroundColor: 'rgb(255, 255, 255)' })
})
