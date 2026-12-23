import { act, renderHook } from '@testing-library/react'
import { expect, test } from 'vitest'
import { ScoresProvider, useScores } from './use-scores'

test('scores, and can undo until the sheet is empty', () => {
  const { result } = renderHook(useScores, { wrapper: ScoresProvider })
  expect(result.current.canUndo).toBe(false)

  act(() => result.current.score('Ana', 20))
  expect(result.current.totalOf('Ana')).toBe(20)
  expect(result.current.canUndo).toBe(true)

  act(() => result.current.undo())
  expect(result.current.totalOf('Ana')).toBe(0)
  expect(result.current.canUndo).toBe(false)
})

test('says what is missing without a provider', () => {
  expect(() => renderHook(useScores)).toThrow('useScores needs a ScoresProvider')
})
