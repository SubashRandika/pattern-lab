import { expect, test } from 'vitest'
import { scoresReducer, type Score } from './scores'

test('adds a score at the end', () => {
  const before: Score[] = [{ player: 'Ana', points: 5 }]
  const after = scoresReducer(before, { type: 'scored', player: 'Ben', points: 8 })
  expect(after).toEqual([{ player: 'Ana', points: 5 }, { player: 'Ben', points: 8 }])
})
