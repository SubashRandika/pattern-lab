import { act, renderHook } from '@testing-library/react'
import { expect, test } from 'vitest'
import { scoresReducer, type Score } from './scores'
import { ScoresProvider, useScores } from './use-scores'

test('a round earns 10 extra from 50 points on', () => {
  const before: Score[] = []
  Object.freeze(before)
  const round = { type: 'scored', player: 'Ana', points: 50 } as const
  expect(scoresReducer(before, round)).toEqual([{ player: 'Ana', points: 60 }])
})

test('a score reaches the total', () => {
  const { result } = renderHook(useScores, { wrapper: ScoresProvider })
  act(() => result.current.score('Ana', 20))
  expect(result.current.totalOf('Ana')).toBe(20)
})
