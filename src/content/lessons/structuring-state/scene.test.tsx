import { fireEvent, render, screen } from '@testing-library/react'
import { expect, test, vi } from 'vitest'
import { logRuns, takeRuns } from '@/test/run-log'
import { later, liked, start } from './samples/flat'
import { Thread } from './samples/thread'
import { scene } from './scene'

vi.mock('react/jsx-dev-runtime', (original) => logRuns(original))
vi.mock('react/jsx-runtime', (original) => logRuns(original))

const step = (id: string) => scene.steps.find((s) => s.id === id)!
const value = (id: string, node: string) => step(id).set![node]!.value!
const posts = () => screen.getAllByRole('listitem').length

test('React runs what the visualization says', () => {
  render(<Thread />)
  expect(takeRuns()).toEqual(step('first').runs)
  expect(value('first', 'post')).toBe(`${posts()} posts drawn`)
  expect(value('first', 'posts')).toBe(`${Object.keys(start).length} posts`)

  fireEvent.click(screen.getByRole('button', { name: 'Like “They pass now”' }))
  expect(takeRuns()).toEqual(step('render').runs)
  expect(screen.getByText(/They pass now, likes: 1/)).toBeVisible()

  fireEvent.click(screen.getByRole('button', { name: 'Hide 1 reply to “Not before the tests pass”' }))
  expect(takeRuns()).toEqual(step('hide').runs)
  expect(value('hide', 'post')).toBe(`${posts()} posts drawn`)
  expect(screen.queryByText(/They pass now/)).toBeNull()

  fireEvent.click(screen.getByRole('button', { name: 'Load new posts' }))
  expect(takeRuns()).toEqual(step('load').runs)
  expect(value('load', 'posts')).toBe(`${Object.keys(later).length} posts`)
  expect(screen.getByRole('button', { name: 'Show 1 reply to “Not before the tests pass”' })).toHaveAttribute('aria-expanded', 'false')
})

test('a like replaces one entry, and keeps the others', () => {
  const next = liked(start, 'p2')
  expect(next).not.toBe(start)
  expect(next.p2).not.toBe(start.p2)
  expect([next.root, next.p1, next.p3]).toEqual([start.root, start.p1, start.p3])
  expect(next.p1).toBe(start.p1)
  expect(next.p3).toBe(start.p3)
})

test('only the like claims that nothing runs', () => expect(scene.steps.filter((s) => !s.runs).map((s) => s.id)).toEqual(['like']))
