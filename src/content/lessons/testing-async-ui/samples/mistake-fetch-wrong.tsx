import { render, screen } from '@testing-library/react'
import { afterEach, expect, test, vi } from 'vitest'
import { FreeTimes } from './free-times'

afterEach(() => { vi.unstubAllGlobals() })

test('shows the free times', async () => {
  vi.stubGlobal('fetch', async () => Response.json(['09:30']))
  render(<FreeTimes />)
  expect(await screen.findByText('09:30')).toBeVisible()
})
