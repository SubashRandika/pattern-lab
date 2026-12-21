import { act, fireEvent, render, screen } from '@testing-library/react'
import { beforeEach, describe, expect, test, vi } from 'vitest'
import { takeRuns } from '@/test/run-log'
import { Sheet as Both } from './samples/both'
import { Sheet as Start } from './samples/start'
import { setAmount } from './samples/with-store'

vi.mock('react/jsx-dev-runtime', async (original) => (await import('@/test/run-log')).logRuns(original))
vi.mock('react/jsx-runtime', async (original) => (await import('@/test/run-log')).logRuns(original))

const runs = (name: string) => takeRuns().filter((run) => run === name).length
beforeEach(() => { takeRuns() })

describe('a small spreadsheet', () => {
  test('with everything in one context, one amount runs all 500 cells', () => {
    render(<Start />)
    expect(runs('Cell')).toBe(500)
    fireEvent.click(screen.getByText('B3 €0.00'))
    expect(screen.getByText('B3 €1.00')).toBeInTheDocument()
    expect(runs('Cell')).toBe(500)
  })

  test('with the amounts in a store, one amount runs one cell', () => {
    render(<Both />)
    takeRuns()
    act(() => setAmount('B3', 5))
    expect(screen.getByText('€5.00')).toBeInTheDocument()
    expect(takeRuns()).toEqual(['Cell', 'Amount'])
    act(() => setAmount('B3', 0))
  })

  test('a change of the currency runs what shows it, and no cell', () => {
    render(<Both />)
    takeRuns()
    fireEvent.click(screen.getByText('Change the currency'))
    expect(screen.getAllByText('£0.00')).toHaveLength(500)
    const all = takeRuns()
    expect(all.filter((name) => name === 'Amount')).toHaveLength(500)
    expect(all.filter((name) => name === 'Cell')).toHaveLength(0)
  })

  test('the cell being edited keeps that to itself', () => {
    render(<Both />)
    takeRuns()
    fireEvent.click(screen.getByText(/^B3$/))
    expect(runs('Cell')).toBe(1)
    fireEvent.change(screen.getByLabelText('B3'), { target: { value: '12' } })
    expect(runs('Cell')).toBe(1)
    fireEvent.blur(screen.getByLabelText('B3'))
    expect(screen.getByText('€12.00')).toBeInTheDocument()
  })
})
