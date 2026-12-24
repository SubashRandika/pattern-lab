import { render, screen } from '@testing-library/react'
import { expect, test } from 'vitest'
import { failedChecks } from '@/test/run-checks'
import checks from './samples/challenge/spec'
import * as solution from './samples/challenge/solution/song-box'
import { App } from './samples/challenge/starter/app'
import * as starter from './samples/challenge/starter/song-box'
import * as keepsTheFirstFunction from './samples/challenge/wrong/keeps-the-first-function'
import * as madeOnlyOnce from './samples/challenge/wrong/made-only-once'
import * as neverDestroys from './samples/challenge/wrong/never-destroys'
import * as newPlayerForEachSong from './samples/challenge/wrong/new-player-for-each-song'
import * as oneEffectForBoth from './samples/challenge/wrong/one-effect-for-both'
import * as titleInTheBox from './samples/challenge/wrong/title-in-the-box'

const [one, speed, song, newest, leaves, strict, title] = checks(solution).map((c) => c.name)

test('the solution passes every check', async () => expect(await failedChecks(checks(solution))).toEqual([]))
test('the starter passes only the first', async () => expect(await failedChecks(checks(starter))).toEqual([speed, song, newest, leaves, strict, title]))
test('there are seven checks', () => expect([one, speed, song, newest, leaves, strict, title].every(Boolean) && checks(solution).length).toBe(7))

test.each([
  ['loads the song again for a new speed', oneEffectForBoth, [speed]],
  ['makes a player for each song', newPlayerForEachSong, [song]],
  ['keeps the first function', keepsTheFirstFunction, [newest]],
  ['never destroys its player', neverDestroys, [leaves, strict]],
  ['refuses to make a second player', madeOnlyOnce, [strict]],
  ['puts the title into the box', titleInTheBox, [title]],
])('a solution that %s fails for that reason', async (_, wrong, expected) => expect(await failedChecks(checks(wrong))).toEqual(expected))

test('the preview of the challenge renders App from app.tsx', () => {
  render(<App />)
  expect(screen.getByText(/blackbird, note 1 of 10/)).toBeInTheDocument()
})
