import { render, screen } from '@testing-library/react'
import { Component, type ReactNode } from 'react'
import { expect, test, vi } from 'vitest'
import { logRuns, takeRuns } from './run-log'

vi.mock('react/jsx-dev-runtime', (original) => logRuns(original))
vi.mock('react/jsx-runtime', (original) => logRuns(original))

class Guard extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() { return { failed: true } }
  render() { return this.state.failed ? <p>Failed</p> : this.props.children }
}
function Broken(): ReactNode { throw new Error('broken') }
function Fine() { return <p>Fine</p> }

test('a class component is logged under its own name, and still works as a class', () => {
  vi.spyOn(console, 'error').mockImplementation(() => {})
  render(<><Guard><Fine /></Guard><Guard><Broken /></Guard></>)
  expect(screen.getByText('Fine')).toBeInTheDocument()
  expect(screen.getByText('Failed')).toBeInTheDocument()
  const runs = takeRuns()
  expect(runs.slice(0, 2)).toEqual(['Guard', 'Fine'])
  expect(runs.filter((r) => r === 'Guard').length).toBeGreaterThanOrEqual(3)
})
