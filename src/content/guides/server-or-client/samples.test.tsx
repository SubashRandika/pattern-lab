import { act, fireEvent, render, screen } from '@testing-library/react'
import type { ReactNode } from 'react'
import { renderToString } from 'react-dom/server'
import { afterEach, beforeEach, expect, test, vi } from 'vitest'
import { renderServer } from '@/test/render-server'
import AnimalPage from './samples/animal-page'
import { getAnimal } from './samples/animals'
import { FavouriteButton } from './samples/favourite-button'
import { NextFeeding } from './samples/next-feeding'
import { PhotoViewer } from './samples/photo-viewer'
import { FeedingTimes as OnClient } from './samples/with-client'
import { FeedingTimes as OnServer } from './samples/with-server'

// What Next.js does with the page was checked in a real build: see D-107.
const client = { FavouriteButton, NextFeeding, PhotoViewer }

beforeEach(() => {
  localStorage.clear()
  vi.useFakeTimers({ toFake: ['setInterval', 'clearInterval', 'Date'] })
  at('13:59')
})
afterEach(() => vi.useRealTimers())

const at = (time: string) => vi.setSystemTime(new Date(`2026-12-23T${time}:00Z`))
const wait = (ms: number) => act(() => vi.advanceTimersByTime(ms))
const items = () => screen.getAllByRole('listitem').map((item) => item.textContent)

async function visit(tree: ReactNode, parts = {}) {
  const { payload, errors, page } = await renderServer(tree, parts)
  expect(errors).toEqual([])
  return { payload, tree: await page() }
}

test('a Server Component reads the times itself, and sends only the finished list', async () => {
  const { payload, tree } = await visit(<OnServer id="red-panda" />)
  render(tree)
  expect(items()).toEqual(['10:30', '14:00', '16:15'])
  expect(payload).not.toContain('I[')
  expect(payload).not.toContain('New medicine since Monday')
  wait(60_000)
  expect(items()).toEqual(['10:30', '14:00', '16:15'])
})

test('a Client Component marks the next feeding, and moves on with the clock', () => {
  render(<OnClient times={['10:30', '14:00', '16:15']} />)
  expect(items()).toEqual(['10:30', '14:00, next', '16:15'])
  wait(60_000)
  expect(items()).toEqual(['10:30', '14:00', '16:15, next'])
})

test('the server cannot say which feeding is next: its HTML has the list only', () => {
  const html = renderToString(<OnClient times={['10:30', '14:00']} />)
  expect(html).toContain('<li>14:00</li>')
  expect(html).not.toContain('next')
})

test('whole records handed to a Client Component are sent, also what it does not show', async () => {
  const animal = await getAnimal('red-panda')
  const { payload } = await visit(<OnClient times={animal.feedings} {...animal} />, { OnClient })
  expect(payload).toContain('New medicine since Monday')
})

test('the recommended page: the private notes stay, the list is finished, and one line follows the clock', async () => {
  const { payload, tree } = await visit(<AnimalPage />, client)
  expect(payload).not.toContain('New medicine since Monday')
  const html = renderToString(tree)
  expect(html).toContain('<li>14:00</li>')
  expect(html.replaceAll('<!-- -->', '')).toContain('Next feeding: …')
  render(tree)
  expect(screen.getByText('Next feeding: 14:00')).toBeInTheDocument()
  wait(60_000)
  expect(screen.getByText('Next feeding: 16:15')).toBeInTheDocument()
  at('18:00')
  wait(1000)
  expect(screen.getByText('Next feeding: tomorrow, 10:30')).toBeInTheDocument()
})

test('the recommended page: photos change in the browser, and the favourite is remembered there', async () => {
  const { tree } = await visit(<AnimalPage />, client)
  const { unmount } = render(tree)
  expect(screen.getByRole('img', { name: 'A red panda asleep on a branch' })).toBeInTheDocument()
  fireEvent.click(screen.getByRole('button', { name: 'Next photo' }))
  expect(screen.getByRole('img', { name: 'A red panda eating bamboo' })).toBeInTheDocument()
  const favourite = () => screen.getByRole('button', { name: 'My favourite' })
  expect(favourite()).toHaveAttribute('aria-pressed', 'false')
  fireEvent.click(favourite())
  expect(favourite()).toHaveAttribute('aria-pressed', 'true')
  unmount()
  render(<FavouriteButton id="red-panda" />)
  expect(favourite()).toHaveAttribute('aria-pressed', 'true')
})
