import { fireEvent, render, screen } from '@testing-library/react'
import { expect, test, vi } from 'vitest'
import { takeRuns } from '@/test/run-log'
import { SkateCount } from './samples/skate-count'
import { SkateDesk } from './samples/skate-desk'
import { scene } from './scene'

vi.mock('react/jsx-dev-runtime', async (original) => (await import('@/test/run-log')).logRuns(original))
vi.mock('react/jsx-runtime', async (original) => (await import('@/test/run-log')).logRuns(original))

const claimed = (...ids: string[]) => ids.flatMap((id) => scene.steps.find((s) => s.id === id)!.runs!)
const click = (name: string) => fireEvent.click(screen.getByRole('button', { name }))

test('the page does what each step of the visualization says', () => {
  const calls: string[] = [], shown: string[] = []
  for (const name of ['componentDidMount', 'componentDidUpdate', 'componentWillUnmount'] as const) {
    const original = SkateCount.prototype[name] as (...args: unknown[]) => void
    vi.spyOn(SkateCount.prototype, name).mockImplementation(function (this: SkateCount, ...args: unknown[]) {
      calls.push(name)
      shown.push(`${this.props.size}: ${this.state.left}`)
      original.apply(this, args)
    })
  }
  const took = () => [calls.splice(0), shown.splice(0)]
  takeRuns()
  render(<SkateDesk />)
  expect(takeRuns()).toEqual(claimed('appear', 'mount'))
  // The second call is for the number that came at once.
  expect(took()).toEqual([['componentDidMount', 'componentDidUpdate'], ['38: 0', '38: 5']])

  click('Hire a pair')
  expect(takeRuns()).toEqual(claimed('hire'))
  expect(took()).toEqual([['componentDidUpdate'], ['38: 4']])

  click('Size 42')
  expect(takeRuns()).toEqual(claimed('size', 'update'))
  expect(took()).toEqual([['componentDidUpdate', 'componentDidUpdate'], ['42: 4', '42: 2']])

  click('Close the desk')
  expect(takeRuns()).toEqual(claimed('leave'))
  expect(took()[0]).toEqual(['componentWillUnmount'])
})
