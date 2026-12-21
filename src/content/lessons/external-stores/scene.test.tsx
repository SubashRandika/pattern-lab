import { act, cleanup, render, screen } from '@testing-library/react'
import { useEffect } from 'react'
import { expect, test, vi } from 'vitest'
import { takeRuns } from '@/test/run-log'
import { auction, placeBid } from './samples/auction'
import { AuctionPage } from './samples/auction-page'

vi.mock('react/jsx-dev-runtime', async (original) => (await import('@/test/run-log')).logRuns(original))
vi.mock('react/jsx-runtime', async (original) => (await import('@/test/run-log')).logRuns(original))

const rows = () => takeRuns().filter((name) => name === 'LotRow').length
const kite = () => screen.getByText(/^Kite 7: /).firstChild!.parentElement!.textContent

test('the store and the rows do what each step of the visualization says', () => {
  render(<AuctionPage show={12} />)
  expect(rows()).toBe(12)

  // New objects: a new state, new lots and a new lot 7; the others are the same.
  const before = auction.get()
  const told = vi.fn()
  const leave = auction.subscribe(told)
  act(() => {
    placeBid(7, 110)
    // Everyone is told, and nothing has run yet.
    expect(told).toHaveBeenCalledTimes(1)
    expect(rows()).toBe(0)
  })
  const after = auction.get()
  expect(after.lots).not.toBe(before.lots)
  expect(after.lots[7]).not.toBe(before.lots[7])
  expect(after.lots[8]).toBe(before.lots[8])

  // One row runs, and the page does not.
  const runs = takeRuns()
  expect(runs.filter((name) => name === 'LotRow')).toHaveLength(1)
  expect(runs).not.toContain('AuctionPage')
  expect(kite()).toContain('Kite 7: 110 euros')

  // A bid that comes too early: after the first render, before the rows have subscribed.
  cleanup()
  function Early() {
    useEffect(() => placeBid(7, 120), [])
    return null
  }
  render(<><Early /><AuctionPage show={12} /></>)
  expect(kite()).toContain('Kite 7: 120 euros')
  takeRuns()

  // Nothing has changed: nobody is told, and nothing runs.
  told.mockClear()
  act(() => placeBid(7, 90))
  expect(told).not.toHaveBeenCalled()
  expect(takeRuns()).toEqual([])
  leave()
})
