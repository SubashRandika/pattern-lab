import { fireEvent, render, screen } from '@testing-library/react'
import { expect, test } from 'vitest'
import { plainLines } from '@/lib/code'
import { Evolution } from './evolution'

const steps = [
  { label: 'Version one', note: 'It starts simple.', file: 'a.tsx', code: plainLines('one'), lines: undefined },
  { label: 'Add a badge', note: 'It grows.', file: 'b.tsx', code: plainLines('one\ntwo'), lines: [2, 2] as [number, number] },
]

test('shows the first version, then whichever the learner picks', () => {
  render(<Evolution steps={steps} />)
  expect(screen.getByText('It starts simple.')).toBeVisible()
  fireEvent.click(screen.getByRole('button', { name: 'Add a badge' }))
  expect(screen.getByText('It grows.')).toBeVisible()
  expect(screen.getByRole('button', { name: 'Add a badge' })).toHaveAttribute('aria-pressed', 'true')
  expect(document.querySelector('mark')).toHaveTextContent('two')
})
