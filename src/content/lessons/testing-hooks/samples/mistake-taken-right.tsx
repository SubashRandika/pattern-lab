import { act, renderHook } from '@testing-library/react'
import { expect, test } from 'vitest'
import { ScoresProvider, useScores } from './use-scores'

test('adds a score to the total', () => {
  const { result } = renderHook(useScores, { wrapper: ScoresProvider })
  act(() => result.current.score('Ana', 20))
  expect(result.current.totalOf('Ana')).toBe(20)
})
