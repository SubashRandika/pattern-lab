import { render } from '@testing-library/react'
import { expect, test } from 'vitest'
import { Tiles } from './samples/recap'

// A file of its own, because the recap adds a plugin with an id that `makers.tsx` uses too.
test('the recap adds a tile, and shows a dash for a missing value', () => {
  const { container, rerender } = render(<Tiles readings={{}} />)
  expect(container).toHaveTextContent('Soil: – %')
  rerender(<Tiles readings={{ soil: 31 }} />)
  expect(container).toHaveTextContent('Soil: 31 %')
})
