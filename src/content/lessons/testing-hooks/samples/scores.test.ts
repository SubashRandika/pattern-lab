import { expect, test } from 'vitest'
import { scoresReducer, totalOf, type Action, type Score } from './scores'

test('a round earns 10 extra from 50 points on', () => {
  expect(scoresReducer([], { type: 'scored', player: 'Ana', points: 49 })).toEqual([{ player: 'Ana', points: 49 }])
  expect(scoresReducer([], { type: 'scored', player: 'Ana', points: 50 })).toEqual([{ player: 'Ana', points: 60 }])
})

test('undo takes back the last score, and leaves the old list alone', () => {
  const before: Score[] = [{ player: 'Ana', points: 5 }, { player: 'Ben', points: 8 }]
  Object.freeze(before)
  expect(scoresReducer(before, { type: 'undone' })).toEqual([{ player: 'Ana', points: 5 }])
})

test('undo on an empty sheet changes nothing', () => {
  expect(scoresReducer([], { type: 'undone' })).toEqual([])
})

test('a whole game: score, undo, score again', () => {
  const game: Action[] = [
    { type: 'scored', player: 'Ana', points: 70 },
    { type: 'undone' },
    { type: 'scored', player: 'Ana', points: 7 },
    { type: 'scored', player: 'Ben', points: 50 },
  ]
  const scores = game.reduce(scoresReducer, [])
  expect(totalOf(scores, 'Ana')).toBe(7)
  expect(totalOf(scores, 'Ben')).toBe(60)
})
