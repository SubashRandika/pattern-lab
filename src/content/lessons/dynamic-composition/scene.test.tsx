import { fireEvent, render, screen } from '@testing-library/react'
import { expect, test, vi } from 'vitest'
import { logRuns, takeRuns } from '@/test/run-log'
import { App } from './samples/page'
import { scene } from './scene'

vi.mock('react/jsx-dev-runtime', (original) => logRuns(original))
vi.mock('react/jsx-runtime', (original) => logRuns(original))

const claimed = (...ids: string[]) => ids.flatMap((id) => scene.steps.find((s) => s.id === id)!.runs!)
const click = (name: string) => fireEvent.click(screen.getByRole('button', { name }))

test('React runs what the visualization says it runs', () => {
  const { container } = render(<App />)
  expect(takeRuns()).toEqual(claimed('data', 'look-up', 'show'))
  const [text, quote] = [screen.getByText(/Three rooms/), screen.getByText(/tired of grey/)]
  expect([...container.children].slice(0, 2)).toEqual([text, quote])

  click('Change the order')
  expect(takeRuns()).toEqual(claimed('order'))
  expect(container.children[0]).toBe(quote)
  expect(container.children[1]).toBe(text)

  click('Add a game')
  expect(takeRuns()).toEqual(claimed('unknown'))
  expect(container.children[0]).toBe(quote)
  expect(container.children[1]).toBe(text)
  expect(container.children[2]).toHaveTextContent('(This page cannot show a “game” yet.)')
})

test('the diagram fills as many parts as React runs', () => {
  for (const { set, runs } of scene.steps) expect(Object.values(set!).filter((part) => part.status === 'rendering')).toHaveLength(runs!.length)
})
