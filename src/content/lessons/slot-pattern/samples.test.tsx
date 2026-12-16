import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, test, vi } from 'vitest'
import { App as Starter } from './samples/challenge/starter/app'
import { isFilled } from './samples/is-filled'
import Layout from './samples/layout'
import { App as Links } from './samples/link-row'
import { Filters as CloseRight } from './samples/mistake-close-right'
import { Filters as CloseWrong } from './samples/mistake-close-wrong'
import { Book as EarlyRight, type Loan } from './samples/mistake-early-right'
import { Book as EarlyWrong } from './samples/mistake-early-wrong'
import { BookPage as EmptyRight } from './samples/mistake-empty-right'
import { BookPage as EmptyWrong } from './samples/mistake-empty-wrong'
import { Favourite as IconRight } from './samples/mistake-icon-right'
import { Favourite as IconWrong } from './samples/mistake-icon-wrong'
import { BookHeader as ManyRight } from './samples/mistake-many-right'
import { BookHeader as ManyWrong } from './samples/mistake-many-wrong'
import { Member as NothingRight } from './samples/mistake-nothing-right'
import { Member as NothingWrong } from './samples/mistake-nothing-wrong'
import { Settings } from './samples/question-default'
import { Hours } from './samples/question-footer'
import { App as Waits } from './samples/question-waits'
import { App as Recap } from './samples/recap'
import { Book as ChildrenBook, Member as ChildrenMember } from './samples/row-1'
import { Row as PropsRow } from './samples/row-2'
import { Book as MarkedBook, Row as MarkedRow, RowEnd, RowStart } from './samples/row-3'
import { App as Defaults } from './samples/row-default'
import { Member, Row as OptionalRow } from './samples/row-optional'
import { App as Slots } from './samples/row-slots'

const none = () => {}
/** The class of each box directly inside the row. */
const boxes = (row: HTMLElement) => [...row.children].map((box) => box.className || box.tagName)

describe('the problem', () => {
  test('with children only, a page can forget a wrapper', () => {
    render(<ul><ChildrenBook /><ChildrenMember /></ul>)
    const [book, member] = screen.getAllByRole('listitem')
    expect(boxes(book!)).toEqual(['row-start', 'row-main', 'row-end'])
    expect(boxes(member!)).toEqual(['row-start', 'row-main', 'BUTTON'])
  })
  test('with a prop for everything, the row knows books, members and loans', () => {
    render(<ul><PropsRow title="Dune" cover="📕" left={3} /><PropsRow title="Ada" photo="👩" onMessage={none} /><PropsRow title="Emma" dueDate="4 May" /></ul>)
    expect(screen.getAllByRole('listitem').map((row) => row.textContent)).toEqual(['📕Dune3 left', '👩AdaMessage', 'EmmaDue 4 May'])
  })
  test('a part found by its type is lost as soon as a page wraps it', () => {
    const { unmount } = render(<MarkedRow title="Dune"><RowEnd>3 left</RowEnd><RowStart>📕</RowStart></MarkedRow>)
    expect(screen.getByRole('listitem')).toHaveTextContent('📕Dune3 left')
    unmount()
    render(<MarkedBook />)
    expect(screen.getByRole('listitem').textContent).toBe('📕Dune')
  })
  test('the challenge starts with a footer in the wrong place', () => {
    render(<Starter />)
    const footer = screen.getByText('12 loans this week')
    expect(footer.compareDocumentPosition(screen.getByText('Ada has borrowed Dune.')) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()
  })
})

describe('implementations', () => {
  test('one row holds three kinds of things', () => {
    render(<Slots />)
    expect(screen.getAllByRole('listitem').map((row) => row.textContent)).toEqual(['📕Dune3 left', '👩AdaMessage', 'Opening hours'])
    expect(boxes(screen.getAllByRole('listitem')[2]!)).toEqual(['row-start', 'row-main', 'row-end'])
  })
  test.each([[null, false], [undefined, false], [false, false], [true, false], [0, true], ['text', true], [<b key="b" />, true]])('isFilled(%s) is %s', (slot, filled) => expect(isFilled(slot)).toBe(filled))
  test('an empty slot leaves no box, and 0 is not empty', () => {
    render(<ul><OptionalRow title="Opening hours" /><Member name="Ada" isNew={false} loans={0} /></ul>)
    const [hours, ada] = screen.getAllByRole('listitem')
    expect(boxes(hours!)).toEqual(['row-main'])
    expect(boxes(ada!)).toEqual(['row-main', 'row-end'])
    expect(ada).toHaveTextContent('Ada0')
  })
  test('left out means the default, and null means nothing', () => {
    render(<Defaults />)
    expect(screen.getAllByRole('listitem').map((row) => row.textContent)).toEqual(['Opening hours›', 'Fines€2.40', 'Version 4.2'])
  })
  test('the app’s own link and the plain one get the same props', () => {
    render(<Links />)
    expect(screen.getByRole('link', { name: 'Dune' })).toHaveAttribute('href', '/books/dune')
    expect(screen.getByRole('link', { name: 'The library’s own site' })).toHaveAttribute('href', 'https://library.example')
    for (const link of screen.getAllByRole('link')) expect(link).toHaveClass('row-link')
  })
  test('a layout places the slots that Next.js fills', () => {
    render(<Layout loans="Dune" members="Ada">Overview</Layout>)
    expect(within(screen.getByRole('region', { name: 'Loans' })).getByText('Dune')).toBeVisible()
    expect(screen.getByRole('main')).toHaveTextContent('Overview')
  })
  test('the recap works', () => {
    render(<Recap />)
    expect(boxes(screen.getByRole('listitem'))).toEqual(['row-start', 'row-main', 'row-end'])
  })
})

describe('mistakes', () => {
  test('an empty slot leaves an empty landmark', () => {
    const { unmount } = render(<EmptyWrong>Dune</EmptyWrong>)
    expect(screen.getByRole('complementary', { name: 'Notes' })).toBeEmptyDOMElement()
    unmount()
    render(<EmptyRight>Dune</EmptyRight>)
    expect(screen.queryByRole('complementary')).toBeNull()
  })
  test('a component that shows nothing still fills its slot', () => {
    render(<ul><NothingWrong name="Ada" fine={0} /><NothingRight name="Alan" fine={0} /><NothingRight name="Grace" fine={2} /></ul>)
    const [ada, alan, grace] = screen.getAllByRole('listitem')
    expect(ada!.querySelector('.row-end')).toBeEmptyDOMElement()
    expect(boxes(alan!)).toEqual(['row-main'])
    expect(grace).toHaveTextContent('Grace€2')
  })
  test.each([['called by the page works before anybody asks', EarlyWrong, true], ['made for the slot waits', EarlyRight, false]])('a list %s', async (_, Book, early) => {
    let reads = 0
    const loan = (name: string, days: number): Loan => ({ name, get days() { reads++; return days } })
    render(<ul><Book loans={[loan('Ada', 3), loan('Alan', 9)]} /></ul>)
    expect(reads > 0).toBe(early)
    await userEvent.click(screen.getByRole('button', { name: 'Details of Dune' }))
    expect(screen.getByText('Alan: 9 days')).toBeVisible()
    expect(reads).toBeGreaterThan(0)
  })
  test('a whole button in a slot can be anything, and here it is not a button', async () => {
    const close = vi.fn()
    const { unmount } = render(<CloseWrong onClose={close} />)
    expect(screen.queryByRole('button')).toBeNull()
    unmount()
    render(<CloseRight onClose={close} />)
    await userEvent.click(screen.getByRole('button', { name: 'Close Filters' }))
    expect(close).toHaveBeenCalledOnce()
  })
  test('both icons look the same', () => {
    const { container } = render(<ul><IconWrong /><IconRight /></ul>)
    const [first, second] = container.querySelectorAll('svg')
    expect(first!.outerHTML).toBe(second!.outerHTML)
  })
  test('both headers show the same parts', () => {
    const texts = [ManyWrong, ManyRight].map((Header) => {
      const { container, unmount } = render(<Header />)
      const text = container.textContent
      unmount()
      return text
    })
    expect(texts[0]).toBe('All booksDuneReserveFrank Herbert')
    expect(texts[1]).toBe(texts[0])
  })
})

describe('questions', () => {
  test('undefined takes the default, and null does not', () => {
    render(<Settings />)
    expect(screen.getAllByRole('listitem').map((row) => row.textContent!.trim())).toEqual(['Opening hours ›', 'Fines ›', 'Version'])
  })
  test('the guide runs once, after the first click', async () => {
    const log = vi.spyOn(console, 'log').mockImplementation(none)
    render(<Waits />)
    expect(log).not.toHaveBeenCalled()
    await userEvent.click(screen.getByRole('button', { name: 'Help' }))
    await userEvent.click(screen.getByRole('button', { name: 'Help' }))
    expect(log.mock.calls).toEqual([['Guide runs']])
    log.mockRestore()
  })
  test('the card has an empty grey bar', () => {
    const { container } = render(<Hours />)
    expect(container.querySelector('footer')).toBeEmptyDOMElement()
    expect(container.querySelector('.icon')).toBeNull()
  })
})
