import { act, renderHook } from '@testing-library/react'
import { expect, test } from 'vitest'
import { ScoresProvider, useScores } from './use-scores'

test('adds a score to the total', () => {
  const { result } = renderHook(useScores, { wrapper: ScoresProvider })
  const { score, totalOf } = result.current
  act(() => score('Ana', 20))
  expect(totalOf('Ana')).toBe(20)
})
