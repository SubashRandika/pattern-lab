import { render, screen } from '@testing-library/react'
import { lazy, Suspense } from 'react'
import { afterEach, describe, expect, test, vi } from 'vitest'
import { App } from './samples/app/app'
import { modules } from './samples/app/modules'
import { App as Before } from './samples/before/app'
import * as visitor from './samples/before/shared/visitor'
import { TablePlan as TablesBefore } from './samples/before/restaurants/table-plan'
import { TicketDesk as DeskBefore } from './samples/before/tickets/ticket-desk'
import { sign } from './samples/mistake-circle-right'
import { Menu as MenuRight } from './samples/mistake-inside-right'
import { Menu as MenuWrong } from './samples/mistake-inside-wrong'
import { createTicketForm } from './samples/mistake-screens-wrong'
import { createRides } from './samples/modules/rides'
import { Seat } from './samples/question-spot'
import { modules as recapModules } from './samples/recap'
import type { AppModule } from './samples/shared/app-module'

const text = () => document.body.textContent
const ida = { id: 'v1', name: 'Ida', age: 12, heightCm: 148, allergies: ['nuts'] }
afterEach(() => vi.restoreAllMocks())

describe('before', () => {
  test('the kitchen’s new age makes the ticket of a child of 12 twice as expensive', () => {
    const { unmount } = render(<DeskBefore visitor={ida} />)
    expect(text()).toBe('Ida, 12 years: €48')
    unmount()
    vi.spyOn(visitor, 'isChild').mockImplementation(({ age }) => age < 14)
    render(<DeskBefore visitor={ida} />)
    expect(text()).toBe('Ida, 12 years: €24')
  })
  test('and the kitchen got what it wanted', () => { render(<TablesBefore visitor={ida} />); expect(text()).toBe('Ida: full menu') })
  test('a link of the menu leads to an empty page, because one of the lists has another address', () => {
    render(<Before path="/tables" visitor={ida} />)
    expect(screen.getByRole('link', { name: 'Tables' })).toHaveAttribute('href', '/tables')
    expect(text()).toBe('TicketsTables')
  })
})

describe('the app made of modules', () => {
  test.each([
    ['/tickets', 'Ida: €24Noor: €48'],
    ['/rides', 'v1: come inv2: come inv9: sorry'],
    ['/tables', 'v1: full menu, no nuts'],
    ['/zoo', 'There is no page at /zoo.'],
  ])('shows the menu and the page at %s', (path, page) => {
    render(<App path={path} />)
    expect(text()).toBe(`TicketsRidesTables${page}`)
  })
  test('every entry of the menu leads to a page', () => {
    for (const { path, label } of modules) {
      const { unmount } = render(<App path={path} />)
      expect(screen.getByRole('link', { name: label })).toHaveAttribute('href', path)
      expect(screen.queryByText(/There is no page/)).toBeNull()
      unmount()
    }
  })
  test('the rides can be tried without the tickets', () => {
    const { Page } = createRides({ hasTicket: (id) => id === 'v9' })
    render(<Page />)
    expect(text()).toBe('v1: sorryv2: sorryv9: come in')
  })
  test('a page from lazy fits into the description, and comes later', async () => {
    const late: AppModule = { path: '/late', label: 'Late', Page: lazy(async () => ({ default: () => <p>here</p> })) }
    render(<Suspense fallback="loading"><late.Page /></Suspense>)
    expect(text()).toBe('loading')
    expect(await screen.findByText('here')).toBeInTheDocument()
  })
  test('the recap', () => {
    const Page = recapModules[1]!.Page
    render(<Page />)
    expect(text()).toBe('Come in')
  })
})

describe('the mistakes', () => {
  test('a circle is gone when the app gives the value', () => expect(sign).toBe('The rides open at 9:00'))
  test('a form that is cut off from its list has to ask for everything', () => {
    const calls: string[] = []
    const needs = { reloadList: () => calls.push('list'), closeDetails: () => calls.push('details'), selected: () => ({ id: 't1', guest: 'Ida' }), setSelected: ({ guest }: { guest: string }) => calls.push(guest) }
    createTicketForm(needs).save('Noor')
    expect(calls).toEqual(['Noor', 'list', 'details'])
  })
  test('both menus say that the rides are closed, and only one of them knows the rides', () => {
    const rides = modules[1]!
    const { unmount } = render(<MenuWrong modules={modules} stormy />)
    expect(text()).toBe('TicketsRides (closed)Tables')
    unmount()
    render(<MenuRight modules={[modules[0]!, { ...rides, useNote: () => 'closed' }, modules[2]!]} />)
    expect(text()).toBe('TicketsRides (closed)Tables')
  })
})

test('the question: whether there is a cushion depends on the price of a ticket', () => {
  render(<Seat rider={{ id: 'v1', heightCm: 148 }} guest={ida} />)
  expect(text()).toBe('Ida: take a cushion')
})
