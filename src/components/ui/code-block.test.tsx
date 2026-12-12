import { render, screen } from '@testing-library/react'
import { expect, test } from 'vitest'
import type { CodeLine } from '@/lib/code'
import { CodeBlock } from './code-block'

const code: CodeLine[] = [[{ text: 'export function ' }, { text: 'Tab', shape: 'circle', declares: true }, { text: '() {' }], [{ text: '  return <' }, { text: 'Tab', shape: 'circle' }, { text: ' />' }], [{ text: '}' }]]
const lines = () => [...screen.getByRole('region', { name: 'Code: tab.tsx' }).querySelectorAll('.code-line')]

test('numbers each line without adding the number to the code', () => {
  render(<CodeBlock title="tab.tsx" code={code} />)
  expect(lines().map((l) => l.getAttribute('data-n'))).toEqual(['1', '2', '3'])
  expect(lines()[2]).toHaveTextContent(/^}$/)
})
test('shows the shape where a part is defined, and marks every use of its name', () => {
  render(<CodeBlock title="tab.tsx" code={code} />)
  expect(lines().map((l) => l.querySelectorAll('svg').length)).toEqual([1, 0, 0])
  expect(lines().map((l) => l.querySelectorAll('.code-name[data-shape=circle]').length)).toEqual([1, 1, 0])
})
test('points out lines, and says which function they are in', () => {
  render(<CodeBlock title="tab.tsx" code={code} marks={[[2, 2]]} />)
  expect([...document.querySelectorAll('mark')].map((m) => m.textContent)).toEqual(['  return <Tab />'])
  expect(screen.getByText('Tab', { selector: '.shape-name' })).toBeVisible()
})
