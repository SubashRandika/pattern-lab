import { render, screen } from '@testing-library/react'
import { expect, test } from 'vitest'
import { Inline } from './inline'

test('code inside bold words is shown as code, and a part of the lesson gets its shape', () => {
  const { container } = render(<Inline text="**Every entry has its own `Item`**, and `key` is **`unique`**." cast={{ square: ['Item'] }} />)
  expect(container).toHaveTextContent('Every entry has its own Item, and key is unique.')
  expect(screen.getByText('Item', { selector: '[data-shape=square]' }).closest('strong')).toHaveTextContent('Every entry has its own Item')
  expect(screen.getByText('unique', { selector: 'code' }).closest('strong')).not.toBeNull()
  expect(screen.getByText('key', { selector: 'code' }).closest('strong')).toBeNull()
})
