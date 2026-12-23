import { renderHook } from '@testing-library/react'
import { expect, test } from 'vitest'
import { ScoresProvider, useScores } from './use-scores'

test('can undo after a score', () => {
  const { result } = renderHook(useScores, { wrapper: ScoresProvider })
  expect(result.current.canUndo).toBe(false)
  result.current.score('Ana', 20)
  expect(result.current.canUndo).toBe(true)
})
