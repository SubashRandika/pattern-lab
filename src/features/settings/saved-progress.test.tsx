import { render, screen } from '@testing-library/react'
import { expect, test } from 'vitest'
import { loadingSnapshot, type ProgressSnapshot } from '@/engines/progress/store'
import { SavedProgress } from './saved-progress'

const show = (change: Partial<ProgressSnapshot>) => render(<SavedProgress progress={{ ...loadingSnapshot, status: 'ready', ...change }} />)
const one = { id: 'a', v: 1, at: '2026-12-11T10:00:00.000Z', localDay: '2026-12-11', lessonId: 'x', type: 'solution-revealed' } as const

test('says it is checking while loading', () => {
  show({ status: 'loading' })
  expect(screen.getByText('Checking saved progress…')).toBeVisible()
})
test('says when nothing is saved', () => {
  show({})
  expect(screen.getByText('Nothing saved yet.')).toBeVisible()
})
test('counts saved activity', () => {
  show({ evidence: [one] })
  expect(screen.getByText('1 activity saved in this browser.')).toBeVisible()
})
test('warns when the browser blocks storage', () => {
  show({ storage: 'memory', evidence: [one] })
  expect(screen.getByText(/not allowing storage/)).toBeVisible()
  expect(screen.queryByText(/saved in this browser/)).toBeNull()
})
test('warns when the latest save failed', () => {
  show({ storage: 'failed', evidence: [one] })
  expect(screen.getByText(/could not be saved/)).toBeVisible()
})
test('mentions records it could not read', () => {
  show({ rejected: 2 })
  expect(screen.getByText(/2 saved records could not be read/)).toBeVisible()
})
