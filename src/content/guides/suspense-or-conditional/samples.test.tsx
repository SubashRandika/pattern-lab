import { act, fireEvent, render, screen } from '@testing-library/react'
import type { ReactNode } from 'react'
import { afterEach, beforeEach, expect, test, vi } from 'vitest'

// Each test imports the samples again, so that the shop’s data module starts with no promises and an empty basket.
async function load() {
  vi.resetModules()
  return {
    suspense: await import('./samples/with-suspense'),
    status: await import('./samples/with-status'),
    basket: await import('./samples/basket'),
    both: await import('./samples/both'),
  }
}

beforeEach(() => vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout', 'Date'] }))
afterEach(() => vi.useRealTimers())

async function after(ms: number) {
  for (let left = ms; left > 0; left -= 50) await act(() => vi.advanceTimersByTimeAsync(Math.min(50, left)))
}
async function show(ui: ReactNode) {
  await act(async () => { render(ui) })
}
const status = () => screen.queryAllByRole('status').map((s) => s.textContent).filter(Boolean)

test('with Suspense: the details and the stock appear together, the reviews later in a boundary of their own', async () => {
  const { suspense } = await load()
  await show(<suspense.BookPage id="lighthouse-keeper" />)
  expect(status()).toEqual(['Loading the book…'])
  await after(450)
  expect(screen.getByRole('heading', { name: 'The Lighthouse Keeper' })).toBeInTheDocument()
  expect(screen.getByText('3 in stock')).toBeInTheDocument()
  expect(status()).toEqual(['Loading reviews…'])
  await after(1100)
  expect(screen.getByRole('list', { name: 'Reviews' })).toHaveTextContent('Ines: Read it in one sitting.')
  expect(status()).toEqual([])
})

test('with a status: the part shows each case itself, also a failure', async () => {
  const { status: withStatus } = await load()
  await show(<><withStatus.BookDetails id="lighthouse-keeper" /><withStatus.BookDetails id="no-such-book" /></>)
  expect(status()).toEqual(['Loading the book…', 'Loading the book…'])
  await after(450)
  expect(screen.getByRole('heading', { name: 'The Lighthouse Keeper' })).toBeInTheDocument()
  expect(screen.getByRole('alert')).toHaveTextContent('The book could not be loaded. Try again later.')
})

test('Add to basket: the button says “Adding…” while the server works, and nothing else waits', async () => {
  const { both } = await load()
  await show(<both.BookShop />)
  expect(screen.getByRole('button', { name: 'Add to basket' })).toBeInTheDocument()
  expect(status()).toEqual(['Loading the book…'])
  await act(async () => { fireEvent.click(screen.getByRole('button', { name: 'Add to basket' })) })
  expect(screen.getByRole('button', { name: 'Adding…' })).toBeInTheDocument()
  await after(450)
  expect(screen.getByRole('heading', { name: 'The Lighthouse Keeper' })).toBeInTheDocument()
  expect(screen.getByRole('button', { name: 'Adding…' })).toBeInTheDocument()
  await after(200)
  expect(screen.getByRole('button', { name: 'Add to basket' })).toBeInTheDocument()
  expect(status()).toContain('1 in your basket')
  await after(1000)
})
