import { render, screen } from '@testing-library/react'
import { afterEach, expect, test, vi } from 'vitest'
import { FreeTimes } from './free-times-1'

afterEach(() => { vi.unstubAllGlobals() })

test('shows the free times', async () => {
  vi.stubGlobal('fetch', async () => ({ ok: true, json: async () => ['09:30'] }))
  render(<FreeTimes />)
  await new Promise((resolve) => setTimeout(resolve, 500))
  expect(screen.getByText('09:30')).toBeVisible()
})
