import { act, render, screen } from '@testing-library/react'
import { expect, test } from 'vitest'
import { createPracticeScale } from './practice-scale'
import { ScaleContext } from './scale-context'
import { Till } from './till'

test('the price follows the weight', () => {
  const scale = createPracticeScale(250)
  render(
    <ScaleContext value={scale}>
      <Till />
    </ScaleContext>,
  )
  expect(screen.getByText('€6.00')).toBeVisible()

  act(() => scale.put(500))
  expect(screen.getByText('€12.00')).toBeVisible()
})
