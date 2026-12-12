import { act, fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, test, vi } from 'vitest'
import * as api from './samples/api'
import { ConfigList } from './samples/config-list'
import { Orders as CopyOrders } from './samples/copy-orders'
import { People as CopyPeople } from './samples/copy-people'
import { Uploads as CopyUploads } from './samples/copy-uploads'
import { DataList, Orders, People } from './samples/data-list'
import { SafeChart } from './samples/error-boundary'
import { PeoplePage as ChildrenPage } from './samples/load-children'
import { PeoplePage as RenderPage } from './samples/load-people'
import { Details as ButtonRight } from './samples/mistake-button-right'
import { Details as ButtonWrong } from './samples/mistake-button-wrong'
import { Page as ComponentRight } from './samples/mistake-component-right'
import { Page as ComponentWrong } from './samples/mistake-component-wrong'
import { People as HookRight } from './samples/mistake-hook-right'
import { People as HookWrong } from './samples/mistake-hook-wrong'
import { Page as LoadRight } from './samples/mistake-load-right'
import { Page as LoadWrong } from './samples/mistake-load-wrong'
import { Summary as NestedRight } from './samples/mistake-nested-right'
import { Summary as NestedWrong } from './samples/mistake-nested-wrong'
import * as StaticRight from './samples/mistake-static-right'
import * as StaticWrong from './samples/mistake-static-wrong'
import { App as Recap } from './samples/recap'
import { People as HookPeople } from './samples/use-list'
import { Numbers } from './samples/virtual-list'

vi.mock('./samples/api', async (original) => {
  const real = await original<typeof api>()
  return { loadPeople: vi.fn(real.loadPeople), loadOrders: vi.fn(real.loadOrders), loadUploads: vi.fn(real.loadUploads) }
})
beforeEach(() => { vi.mocked(api.loadPeople).mockClear() })

const names = () => screen.getAllByRole('listitem').map((li) => li.textContent)

describe('the problem', () => {
  test('the copies work', async () => {
    render(<><CopyPeople /><CopyOrders /><CopyUploads /></>)
    expect(await screen.findByText('Total: 20')).toBeVisible()
    expect(screen.getByText('report.pdf')).toBeVisible()
    expect(names()).toEqual(['Ada', 'Grace'])
  })
  test('the people list reports a failure, and the careless copy loads forever', async () => {
    vi.mocked(api.loadPeople).mockRejectedValueOnce(new Error('offline'))
    vi.mocked(api.loadUploads).mockRejectedValueOnce(new Error('offline'))
    render(<><CopyPeople /><CopyUploads /></>)
    expect(await screen.findByRole('alert')).toBeVisible()
    expect(screen.getByText('Loading…')).toBeVisible()
  })
  test('options collide: a total ignores the count', async () => {
    const load = async () => [{ total: 20 }]
    await act(async () => { render(<ConfigList load={load} layout="total" field="total" showCount />) })
    expect(screen.getByText('Total: 20')).toBeVisible()
    expect(screen.queryByText('1 items')).toBeNull()
  })
})

describe('implementations', () => {
  test.each([['render prop', RenderPage], ['function as children', ChildrenPage]])('%s', async (_, Page) => {
    render(<Page />)
    expect(screen.getByText('Loading…')).toBeVisible()
    expect(await screen.findByText('Ada, Grace')).toBeVisible()
  })
  test.each([['generic list', People], ['hook', HookPeople]])('%s', async (_, List) => {
    render(<List />)
    expect(await screen.findByText('Ada')).toBeVisible()
    expect(names()).toEqual(['Ada', 'Grace'])
  })
  test('one list draws two kinds of data in two ways', async () => {
    render(<Orders />)
    expect(await screen.findByText('Total: 20')).toBeVisible()
  })
  test('the list handles nothing and failure', async () => {
    const none = async () => []
    const fail = async () => { throw new Error('offline') }
    await act(async () => { render(<><DataList load={none}>{() => 'never'}</DataList><DataList load={fail}>{() => 'never'}</DataList></>) })
    expect(screen.getByText('Nothing here yet.')).toBeVisible()
    expect(screen.getByRole('alert')).toBeVisible()
    expect(screen.queryByText('never')).toBeNull()
  })
  test('the virtual list draws only the rows in view', () => {
    const { container } = render(<Numbers />)
    expect(names()[0]).toBe('Row 1')
    expect(names()).toHaveLength(11)
    fireEvent.scroll(container.querySelector('div > div')!, { target: { scrollTop: 3000 } })
    expect(names()[0]).toBe('Row 101')
    expect(names()).toHaveLength(11)
  })
  test('the error boundary lets the page draw the error, and retry', async () => {
    vi.spyOn(console, 'error').mockImplementation(() => {})
    let broken = true
    const Chart = () => { if (broken) throw new Error('No data'); return <p>Chart</p> }
    render(<SafeChart chart={<Chart />} />)
    expect(screen.getByRole('alert')).toHaveTextContent('No data')
    broken = false
    await userEvent.click(screen.getByRole('button', { name: 'Try again' }))
    expect(screen.getByText('Chart')).toBeVisible()
  })
})

describe('mistakes', () => {
  test.each([['as a component, the note is lost', ComponentWrong, ''], ['as a function, the note stays', ComponentRight, 'milk']])('%s', async (_, Page, kept) => {
    render(<Page />)
    await userEvent.type(screen.getByRole('textbox'), 'milk')
    await userEvent.click(screen.getByRole('button', { name: 'Theme' }))
    expect(screen.getByRole('textbox')).toHaveValue(kept)
  })
  test('a hook inside the function crashes when the items arrive', async () => {
    vi.spyOn(console, 'error').mockImplementation(() => {})
    await expect(act(async () => { render(<HookWrong />) })).rejects.toThrow(/more hooks/)
  })
  test('a component inside the function works', async () => {
    render(<HookRight />)
    await userEvent.click(await screen.findByRole('button', { name: 'Count' }))
    expect(screen.getByRole('button', { name: '2' })).toBeVisible()
  })
  test.each([['a new function loads again', LoadWrong, 2], ['the same function does not', LoadRight, 1]])('%s', async (_, Page, loads) => {
    render(<Page />)
    await screen.findByText('2 people')
    await act(async () => { screen.getByRole('button', { name: 'Theme' }).click() })
    expect(api.loadPeople).toHaveBeenCalledTimes(loads)
  })
  test.each([['nested, they load one after another', NestedWrong, false], ['with hooks, they load together', NestedRight, true]])('%s', async (_, Summary, together) => {
    vi.mocked(api.loadOrders).mockClear()
    render(<Summary />)
    expect(vi.mocked(api.loadOrders).mock.calls.length > 0).toBe(together)
    expect(await screen.findByText('2 people, 1 orders, 1 uploads')).toBeVisible()
  })
  test('both cards show the same thing', () => {
    render(<>{StaticWrong.welcome}{StaticRight.welcome}</>)
    expect(screen.getAllByText('Welcome!')).toHaveLength(2)
  })
  test('only the corrected details can be opened by keyboard', async () => {
    const { unmount } = render(<ButtonWrong />)
    await userEvent.tab()
    expect(document.body).toHaveFocus()
    unmount()
    render(<ButtonRight />)
    await userEvent.tab()
    await userEvent.keyboard('{Enter}')
    expect(screen.getByText('Ships in two days.')).toBeVisible()
    expect(screen.getByRole('button')).toHaveAttribute('aria-expanded', 'true')
  })
})

test('the recap works: the page draws what the search finds', async () => {
  render(<Recap />)
  await userEvent.type(screen.getByRole('textbox'), 'an')
  expect(screen.getByText('Banana')).toBeVisible()
  await userEvent.type(screen.getByRole('textbox'), 'x')
  expect(screen.getByText('Nothing found')).toBeVisible()
})
