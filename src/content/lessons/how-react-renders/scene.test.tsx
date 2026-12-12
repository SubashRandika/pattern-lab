import { act, fireEvent, render, screen } from '@testing-library/react'
import { expect, test, vi } from 'vitest'
import { logRuns, takeRuns } from '@/test/run-log'
import { App } from './samples/search-page'
import { scene } from './scene'

vi.mock('react/jsx-dev-runtime', (original) => logRuns(original))
vi.mock('react/jsx-runtime', (original) => logRuns(original))

const runs = (id: string) => scene.steps.find((s) => s.id === id)!.runs

test('React runs what the visualization says, and changes only the list', async () => {
  const { container } = render(<App />)
  expect(takeRuns()).toEqual(runs('first'))
  expect(screen.getAllByRole('listitem')).toHaveLength(3)

  const changes: MutationRecord[] = []
  const observer = new MutationObserver((records) => changes.push(...records))
  observer.observe(container, { subtree: true, childList: true, characterData: true, attributes: true })
  const help = screen.getByText('Type a part of a name.')
  fireEvent.change(screen.getByRole('textbox'), { target: { value: 'b' } })
  await act(async () => {})
  observer.disconnect()

  expect(takeRuns()).toEqual(runs('again'))
  expect(screen.getAllByRole('listitem').map((li) => li.textContent)).toEqual(['Banana'])
  const inList = changes.filter((c) => c.target === screen.getByRole('list'))
  expect(inList.flatMap((c) => [...c.removedNodes]).map((n) => n.textContent)).toEqual(['Apple', 'Cherry'])
  expect(changes.every((c) => inList.includes(c) || c.target === screen.getByRole('textbox'))).toBe(true)
  expect(screen.getByText('Type a part of a name.')).toBe(help)
})

test('the trigger and the commits claim that nothing runs', () => expect(scene.steps.filter((s) => !s.runs).map((s) => s.id)).toEqual(['first-commit', 'trigger', 'commit']))
