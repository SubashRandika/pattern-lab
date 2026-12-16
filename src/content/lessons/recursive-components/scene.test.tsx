import { fireEvent, render, screen } from '@testing-library/react'
import { expect, test, vi } from 'vitest'
import { logRuns, takeRuns } from '@/test/run-log'
import { project } from './samples/files'
import { Tree } from './samples/tree'
import { scene } from './scene'

vi.mock('react/jsx-dev-runtime', (original) => logRuns(original))
vi.mock('react/jsx-runtime', (original) => logRuns(original))

const claimed = (id: string) => scene.steps.find((s) => s.id === id)!.runs
const click = (name: string) => fireEvent.click(screen.getByRole('button', { name }))
const entries = () => screen.getAllByRole('listitem').map((item) => item.firstChild!.textContent)

test('React runs what the visualization says it runs', () => {
  render(<Tree entries={project} />)
  expect(takeRuns()).toEqual(claimed('start'))
  expect(entries()).toEqual(['src', 'readme.md'])

  click('src')
  expect(takeRuns()).toEqual(claimed('open'))
  expect(entries()).toEqual(['src', 'pages', 'app.tsx', 'readme.md'])

  click('pages')
  expect(takeRuns()).toEqual(claimed('deeper'))
  expect(entries()).toEqual(['src', 'pages', 'blog', 'home.tsx', 'app.tsx', 'readme.md'])

  click('src')
  expect(takeRuns()).toEqual(claimed('close'))
  expect(entries()).toEqual(['src', 'readme.md'])

  click('src')
  expect(takeRuns()).toEqual(claimed('again'))
  expect(screen.getByRole('button', { name: 'pages' })).toHaveAttribute('aria-expanded', 'false')
})

test('the diagram fills as many parts as React runs', () => {
  for (const { set, runs } of scene.steps) expect(Object.values(set!).filter((part) => part.status === 'rendering')).toHaveLength(runs!.length)
})
test('every step claims what runs', () => expect(scene.steps.filter((s) => !s.runs)).toEqual([]))
