import { renderHook } from '@testing-library/react'
import { useState } from 'react'
import { test } from 'vitest'

function usePoints(start: number) {
  const [points] = useState(start)
  return points
}

test('starts with the points it is given', () => {
  const { result, rerender } = renderHook(usePoints, { initialProps: 10 })
  rerender(20)
  console.log(result.current)
})
