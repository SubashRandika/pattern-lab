import { createRef } from 'react'
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import NextLink from 'next/link'
import { Slot } from 'radix-ui'
import { describe, expect, test, vi } from 'vitest'
import { Concert as AsChild } from './samples/as-child'
import { Button } from './samples/button'
import { Concert as ClickHandler } from './samples/button-1'
import { Concert as LinkAround } from './samples/button-2'
import { Concert as Branches } from './samples/button-3'
import { Button as Loose, Concert as Basic } from './samples/button-basic'
import { Search } from './samples/button-kept'
import { App as Starter } from './samples/challenge/starter/app'
import { Heading, Programme } from './samples/heading'
import { Button as PlainButton, ButtonLink, GettingHere } from './samples/look'
import { Message as ChangeRight } from './samples/mistake-change-right'
import { Message as ChangeWrong } from './samples/mistake-change-wrong'
import { Concert as ClassRight } from './samples/mistake-class-right'
import { Concert as ClassWrong } from './samples/mistake-class-wrong'
import { Remember as DivRight } from './samples/mistake-div-right'
import { Remember as DivWrong } from './samples/mistake-div-wrong'
import { Artist as DropsRight } from './samples/mistake-drops-right'
import { Artist as DropsWrong } from './samples/mistake-drops-wrong'
import { Actions as TwoRight } from './samples/mistake-two-right'
import { Actions as TwoWrong } from './samples/mistake-two-wrong'
import { Order as TypeRight } from './samples/mistake-type-right'
import { Order as TypeWrong } from './samples/mistake-type-wrong'
import { Review } from './samples/question-change'
import { Friday } from './samples/question-look'
import { Genre } from './samples/question-page'
import { App as Recap } from './samples/recap'
import { Menu } from './samples/stack'

const none = () => {}
const link = (name: string) => screen.getByRole('link', { name })
const button = (name: string) => screen.getByRole('button', { name })

describe('the problem', () => {
  test('a click handler makes no link', () => {
    render(<ClickHandler />)
    expect(button('Tickets')).toBeVisible()
    expect(screen.queryByRole('link')).toBeNull()
  })
  test('a link around a button stops the keyboard twice, and React does not warn', async () => {
    const error = vi.spyOn(console, 'error')
    render(<LinkAround />)
    await userEvent.tab()
    expect(link('Tickets')).toHaveFocus()
    await userEvent.tab()
    expect(button('Tickets')).toHaveFocus()
    expect(error).not.toHaveBeenCalled()
  })
  test('a disabled link still has its address', () => {
    render(<Branches />)
    expect(link('Tickets')).toHaveAttribute('href', '/concerts/12')
    expect(link('Tickets')).not.toHaveAttribute('disabled')
    expect(link('Programme')).not.toHaveAttribute('download')
  })
  test('the challenge starts from a working page', async () => {
    render(<Starter />)
    expect(screen.getByText('Friday 8 January').tagName).toBe('SPAN')
    expect(link('Jazz')).toHaveClass('pill', 'plain')
  })
})

describe('implementations', () => {
  test('the page chooses the element, and its props arrive', () => {
    render(<Basic />)
    expect(link('Tickets').outerHTML).toBe('<a class="button loud" href="/concerts/12">Tickets</a>')
    expect(link('Programme')).toHaveAttribute('download')
    expect(button('Remember')).toHaveClass('button', 'quiet')
  })
  test('with any prop allowed, a typing mistake gives a link that goes nowhere', () => {
    render(<Loose as="a" hreff="/concerts/12">Tickets</Loose>)
    expect(screen.getByText('Tickets')).not.toHaveAttribute('href')
  })
  test('only the button that asks for it sends the form', async () => {
    const log = vi.spyOn(console, 'log').mockImplementation(none)
    render(<Search />)
    await userEvent.click(button('Only today'))
    expect(log.mock.calls).toEqual([['Today']])
    await userEvent.click(button('Search'))
    expect(log.mock.calls).toEqual([['Today'], ['Searching']])
    expect(button('Search')).toHaveClass('button', 'quiet', 'wide')
  })
  test('the types follow the choice', () => {
    const a = createRef<HTMLAnchorElement>()
    const b = createRef<HTMLButtonElement>()
    vi.spyOn(console, 'error').mockImplementation(none)
    render(
      <>
        <Button as="a" href="/x" ref={a} onClick={(event) => event.currentTarget.href}>right</Button>
        <Button as={NextLink} href="/x">right</Button>
        {/* @ts-expect-error A link has no hreff. */}
        <Button as="a" hreff="/x">wrong</Button>
        {/* @ts-expect-error A link has no disabled. */}
        <Button as="a" disabled>wrong</Button>
        {/* @ts-expect-error A button has no address. */}
        <Button href="/x">wrong</Button>
        {/* @ts-expect-error The element is a link. */}
        <Button as="a" ref={b}>wrong</Button>
        {/* @ts-expect-error No heading has this level. */}
        <Heading as="h7">wrong</Heading>
      </>,
    )
    expect(a.current!.tagName).toBe('A')
  })
  test('the level and the size of a heading are independent', () => {
    render(<Programme />)
    expect(screen.getByRole('heading', { name: 'Getting here', level: 2 })).toHaveClass('small')
    expect(screen.getByRole('heading', { name: 'This week', level: 1 })).toHaveClass('large')
  })
  test('asChild gives the look to the link that the page wrote', () => {
    render(<AsChild />)
    expect(link('Tickets')).toHaveClass('button', 'loud', 'wide')
    expect(link('Tickets')).toHaveAttribute('href', '/concerts/12')
    expect(button('Remember')).toHaveClass('button', 'quiet')
  })
  test('Slot joins classes and styles, and calls both handlers', async () => {
    const [own, page] = [vi.fn(), vi.fn()]
    render(<Slot.Root className="a" style={{ top: 1 }} onClick={own}><button className="b" style={{ left: 2 }} onClick={page}>Go</button></Slot.Root>)
    await userEvent.click(button('Go'))
    expect([own, page].map((handler) => handler.mock.calls.length)).toEqual([1, 1])
    expect(button('Go')).toHaveClass('a', 'b')
    expect(button('Go')).toHaveStyle({ top: '1px', left: '2px' })
  })
  test('the look alone works on any element', () => {
    render(<><PlainButton tone="loud">Remember</PlainButton><ButtonLink href="/x">Tickets</ButtonLink><GettingHere /></>)
    expect(button('Remember')).toHaveClass('button', 'loud')
    expect(link('Tickets')).toHaveClass('button', 'quiet')
    expect(screen.getByText('Getting here')).toHaveClass('button', 'quiet')
  })
  test('a stack can be a landmark', () => {
    render(<Menu />)
    expect(within(screen.getByRole('navigation', { name: 'Programme' })).getAllByRole('link')).toHaveLength(2)
  })
  test('the recap works', () => {
    render(<Recap />)
    expect(link('Tickets')).toHaveClass('loud')
    expect(button('Remember')).toHaveClass('quiet')
  })
})

describe('mistakes', () => {
  test.each([['a div cannot be reached or pressed', DivWrong, 0], ['a button can', DivRight, 1]])('with the keyboard, %s', async (_, Remember, saved) => {
    const save = vi.fn()
    render(<Remember onSave={save} />)
    await userEvent.tab()
    await userEvent.keyboard('{Enter}')
    expect(save).toHaveBeenCalledTimes(saved)
    await userEvent.click(screen.getByText('Remember this concert'))
    expect(save).toHaveBeenCalledTimes(saved + 1)
  })
  test.each([['replaces the look', ClassWrong, 'friday'], ['is added to it', ClassRight, 'card friday']])('a class of the page %s', (_, Concert, classes) => {
    render(<Concert />)
    expect(screen.getByRole('article')).toHaveAttribute('class', classes)
  })
  test.each([['another element loses the message', ChangeWrong, ''], ['the same element keeps it', ChangeRight, 'Two seats']])('%s', async (_, Message, text) => {
    render(<Message />)
    await userEvent.type(screen.getByRole('textbox'), 'Two seats')
    await userEvent.click(screen.getByRole('checkbox'))
    expect(screen.getByRole('textbox')).toHaveValue(text)
    expect(screen.getByRole('checkbox')).toBeChecked()
    expect(screen.getByRole('region', { name: 'Urgent message' })).toBeVisible()
  })
  test('a component that drops its props loses the look', () => {
    render(<><DropsWrong /><DropsRight /></>)
    const [wrong, right] = screen.getAllByRole('link', { name: 'The Blue Notes' })
    expect(wrong).not.toHaveAttribute('class')
    expect(right).toHaveClass('button', 'loud')
    expect(wrong!.getAttribute('href')).toBe(right!.getAttribute('href'))
  })
  test.each([['when type is the look, sends the order', TypeWrong, 1], ['when type is free, only helps', TypeRight, 0]])('the help button, %s', async (_, Order, sent) => {
    const [send, help] = [vi.fn(), vi.fn()]
    render(<Order onSend={send} onHelp={help} />)
    await userEvent.click(button('Which seat is best?'))
    expect(help).toHaveBeenCalledOnce()
    expect(send).toHaveBeenCalledTimes(sent)
    await userEvent.click(button('Pay'))
    expect(send).toHaveBeenCalledTimes(sent + 1)
  })
  test('both ways put the same link and button on the page', () => {
    for (const Actions of [TwoWrong, TwoRight]) {
      const { unmount } = render(<Actions onSave={none} />)
      expect(link('Tickets')).toHaveClass('button', 'loud')
      expect(button('Remember')).toHaveClass('button', 'quiet')
      unmount()
    }
  })
})

describe('questions', () => {
  test('the chip is the link itself', () => {
    const { container } = render(<Genre />)
    expect(container.innerHTML).toBe('<a class="chip strong" href="/jazz">Jazz</a>')
  })
  test('the date has an address and no look', () => {
    render(<Friday />)
    expect(link('Friday').outerHTML).toBe('<a href="/programme/2027-01-08">Friday</a>')
  })
  test('the review is gone', async () => {
    render(<Review />)
    await userEvent.type(screen.getByRole('textbox'), 'Wonderful')
    await userEvent.click(button('Wide'))
    expect(screen.getByRole('textbox')).toHaveValue('')
  })
})
