import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, test } from 'vitest'
import { describe as summary, none } from './samples/filters'
import { FilterPanel as Both } from './samples/filters-both'
import { filtersReducer, FilterPanel as WithReducer } from './samples/filters-reducer'
import { FilterPanel as Start } from './samples/filters-start'
import { FilterPanel as WithState } from './samples/filters-state'

const field = (name: string, value: string) => fireEvent.change(screen.getByLabelText(name), { target: { value } })
const line = () => screen.getByRole('paragraph').textContent

test('the summary says what is shown', () => {
  expect(summary(none)).toBe('Everything, any to any')
  expect(summary({ search: 'red', category: 'shoes', min: '20', max: '', inStock: true })).toBe('shoes, 20 to any, in stock, “red”')
})

test('the panel at the start has no rules yet', () => {
  render(<Start />)
  field('From', '20')
  field('Category', 'coats')
  expect(line()).toBe('coats, 20 to any')
})

describe.each([['useState', WithState], ['useReducer', WithReducer]])('with %s', (_, FilterPanel) => {
  test('a new category clears the price range', () => {
    render(<FilterPanel />)
    field('From', '20')
    field('To', '80')
    field('Category', 'shoes')
    expect(line()).toBe('shoes, any to any')
  })
  test('clearing resets every filter', () => {
    render(<FilterPanel />)
    field('Search', 'red')
    field('Category', 'coats')
    field('To', '80')
    fireEvent.click(screen.getByLabelText('In stock only'))
    expect(line()).toBe('coats, any to 80, in stock, “red”')
    fireEvent.click(screen.getByRole('button', { name: 'Clear filters' }))
    expect(line()).toBe('Everything, any to any')
  })
})

test('the reducer can be tested without a component', () => {
  const chosen = filtersReducer({ ...none, min: '20' }, { type: 'category_chosen', category: 'shoes' })
  expect(chosen).toEqual({ ...none, category: 'shoes' })
  expect(filtersReducer(chosen, { type: 'cleared' })).toBe(none)
})

test('folding the panel away keeps the filters', () => {
  render(<Both />)
  field('Category', 'coats')
  fireEvent.click(screen.getByRole('button', { name: 'Filters' }))
  expect(screen.queryByLabelText('Category')).toBeNull()
  expect(line()).toBe('coats, any to any')
  fireEvent.click(screen.getByRole('button', { name: 'Filters' }))
  expect(screen.getByLabelText('Category')).toHaveValue('coats')
})
