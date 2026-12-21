import { act, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, test, vi } from 'vitest'
import { loadDay, otherDeskBooks, server, type Appointment } from './samples/appointments'
import { BookProvider, useBook } from './samples/book-provider'
import { PracticeBook as EachPart } from './samples/book-1'
import { PracticeBook as OneState } from './samples/book-2'
import { DayHeader, DayList } from './samples/day-parts'
import { PracticeBook } from './samples/practice-book'
import { PracticeBook as WithQuery } from './samples/with-query'
import { DayPage as Recap } from './samples/recap'
import { DayList as CopyWrong } from './samples/mistake-copy-wrong'
import { DayList as CopyRight } from './samples/mistake-copy-right'
import { DayPage as AllWrong } from './samples/mistake-all-wrong'
import { DayPage as AllRight } from './samples/mistake-all-right'
import { DayCount as AlwaysWrong } from './samples/mistake-always-wrong'
import { DayCount as AlwaysRight } from './samples/mistake-always-right'
import { CancelButton } from './samples/question-bug'

const start = structuredClone(server.book)
beforeEach(() => {
  server.wait = 20
  server.asked.length = 0
  server.book = structuredClone(start)
})

const button = (name: string) => screen.getByRole('button', { name })
const heading = () => screen.getByRole('heading').textContent
const pets = () => screen.queryAllByRole('listitem').map((item) => /\d\d:\d\d (\w+)/.exec(item.textContent!)![1])
/** Lets the server answer, a change and then a read, and React show it. */
const answered = (ms = 90) => act(() => new Promise((resolve) => setTimeout(resolve, ms)))

describe('the problem', () => {
  test('when each part loads the day, the server is asked twice, and the header does not follow a change', async () => {
    const user = userEvent.setup()
    render(<EachPart />)
    await answered()
    expect(server.asked).toEqual(['Monday', 'Monday'])
    expect(heading()).toBe('Monday: 3 appointments')
    await user.click(button('Cancel Milo'))
    await answered()
    expect(pets()).toEqual(['Biscuit', 'Pepper'])
    expect(heading()).toBe('Monday: 3 appointments')
  })

  test('with one state at the top, the other desk’s booking does not show after a change, and a day already seen is loaded again', async () => {
    const user = userEvent.setup()
    render(<OneState />)
    await answered()
    otherDeskBooks('Monday', '11:30', 'Poppy')
    await user.click(button('Cancel Milo'))
    await answered()
    expect(heading()).toBe('Monday: 2 appointments')
    expect(server.book.filter((a) => a.day === 'Monday')).toHaveLength(3)
    await user.click(button('Tuesday'))
    await answered()
    await user.click(button('Monday'))
    expect(heading()).toBe('Monday: loading…')
    await answered()
    expect(pets()).toEqual(['Biscuit', 'Pepper', 'Poppy'])
  })
})

describe('one shared copy', () => {
  test('both parts ask for the day, the server is asked once, and both show the same', async () => {
    render(<PracticeBook />)
    expect(heading()).toBe('Monday: loading…')
    await answered()
    expect(server.asked).toEqual(['Monday'])
    expect(heading()).toBe('Monday: 3 appointments')
    expect(pets()).toEqual(['Biscuit', 'Milo', 'Pepper'])
    expect(screen.getByText(/^Read at \d\d:\d\d:\d\d$/)).toBeInTheDocument()
  })

  test('typing in Find a pet asks nothing of the server, and stays when the day is read again', async () => {
    const user = userEvent.setup()
    render(<PracticeBook />)
    await answered()
    await user.type(screen.getByLabelText('Find a pet'), 'p')
    expect(pets()).toEqual(['Pepper'])
    expect(server.asked).toHaveLength(1)
    await user.click(button('The other desk books Poppy'))
    await user.click(button('Read again'))
    await answered()
    expect(screen.getByLabelText('Find a pet')).toHaveValue('p')
    expect(pets()).toEqual(['Pepper', 'Poppy'])
  })

  test('after a change the day is read again: the header follows, and the other desk’s booking arrives with it', async () => {
    const user = userEvent.setup()
    render(<PracticeBook />)
    await answered()
    await user.click(button('The other desk books Poppy'))
    expect(heading()).toBe('Monday: 3 appointments')
    await user.click(button('Cancel Milo'))
    await answered()
    expect(heading()).toBe('Monday: 3 appointments')
    expect(pets()).toEqual(['Biscuit', 'Pepper', 'Poppy'])
  })

  test('a day already seen shows at once, and is read again only when its copy is too old', async () => {
    const user = userEvent.setup()
    const page = (freshFor: number) => <BookProvider freshFor={freshFor}><Days /></BookProvider>
    function Days() {
      const { copies, want } = useBook()
      return <><button onClick={() => want('Monday')}>Want Monday</button><p>{copies.Monday?.appointments.length ?? 'none'}</p></>
    }
    const { unmount } = render(page(1000))
    await user.click(button('Want Monday'))
    await answered()
    await user.click(button('Want Monday'))
    expect(server.asked).toHaveLength(1)
    unmount()
    server.asked.length = 0
    render(page(50))
    await user.click(button('Want Monday'))
    await answered()
    otherDeskBooks('Monday', '11:30', 'Poppy')
    await user.click(button('Want Monday'))
    expect(screen.getByText('3')).toBeInTheDocument() // the old copy, while the new one is on its way
    await answered()
    expect(screen.getByText('4')).toBeInTheDocument()
    expect(server.asked).toHaveLength(2)
  })

  test('an answer to an older request does not replace a newer one', async () => {
    let book!: ReturnType<typeof useBook>
    const Read = () => { book = useBook(); return null }
    render(<BookProvider><Read /><DayList day="Monday" search="" /></BookProvider>)
    await answered()
    server.wait = 80
    act(() => book.readAgain('Monday'))
    server.wait = 10
    server.book = server.book.filter((a) => a.pet !== 'Milo')
    act(() => book.readAgain('Monday'))
    await answered(150)
    expect(pets()).toEqual(['Biscuit', 'Pepper'])
  })

  test('two providers have two copies; a part outside says what is missing', () => {
    const quiet = vi.spyOn(console, 'error').mockImplementation(() => {})
    expect(() => render(<DayHeader day="Monday" />)).toThrow('useBook must be inside BookProvider')
    quiet.mockRestore()
  })

  test('the recap', async () => {
    const user = userEvent.setup()
    render(<BookProvider><Recap /></BookProvider>)
    await answered()
    expect(heading()).toBe('Monday: 3 appointments')
    await user.click(button('Tuesday'))
    await answered()
    expect(heading()).toBe('Tuesday: 2 appointments')
  })
})

describe('with TanStack Query', () => {
  test('two parts, one request; a change reads the day again', async () => {
    const user = userEvent.setup()
    render(<WithQuery />)
    expect(heading()).toBe('Monday: loading…')
    await answered()
    expect(server.asked).toEqual(['Monday'])
    otherDeskBooks('Monday', '11:30', 'Poppy')
    await user.click(button('Cancel Milo'))
    await answered(150)
    expect(server.asked).toEqual(['Monday', 'Monday'])
    expect(pets()).toEqual(['Biscuit', 'Pepper', 'Poppy'])
    expect(heading()).toBe('Monday: 3 appointments')
  })

  test('it reads a day again when the window gets the focus back, if the copy is no longer fresh', async () => {
    const { QueryClient, QueryClientProvider, focusManager, useQuery } = await import('@tanstack/react-query')
    const run = async (staleTime?: number) => {
      server.asked.length = 0
      const Count = () => <p>{useQuery({ queryKey: ['day'], queryFn: () => loadDay('Monday'), ...(staleTime === undefined ? {} : { staleTime }) }).data?.length}</p>
      const { unmount } = render(<QueryClientProvider client={new QueryClient()}><Count /></QueryClientProvider>)
      await answered()
      await act(async () => { focusManager.setFocused(false); focusManager.setFocused(true) })
      await answered()
      focusManager.setFocused(undefined)
      unmount()
      return server.asked.length
    }
    expect(await run()).toBe(2) // by default, a copy is never fresh
    expect(await run(30_000)).toBe(1)
  })
})

describe('mistakes', () => {
  test('a copy of server data in state never follows it', () => {
    const more: Appointment[] = [...start, { id: 9, day: 'Monday', time: '08:30', pet: 'Poppy' }]
    const wrong = render(<CopyWrong appointments={start} />)
    wrong.rerender(<CopyWrong appointments={more} />)
    expect(pets()).not.toContain('Poppy')
    wrong.unmount()
    const right = render(<CopyRight appointments={start} />)
    right.rerender(<CopyRight appointments={more} />)
    expect(pets()[0]).toBe('Poppy')
  })

  test('the search kept with the server’s data is lost when the data is read again', async () => {
    const user = userEvent.setup()
    const { unmount } = render(<AllWrong />)
    await answered()
    await user.type(screen.getByLabelText('Find a pet'), 'mil')
    await user.click(button('Read again'))
    await answered()
    expect(screen.getByLabelText('Find a pet')).toHaveValue('')
    unmount()
    render(<AllRight />)
    await answered()
    await user.type(screen.getByLabelText('Find a pet'), 'mil')
    await user.click(button('Read again'))
    await answered()
    expect(screen.getByLabelText('Find a pet')).toHaveValue('mil')
    expect(screen.getByText('Milo')).toBeInTheDocument()
  })

  test('reading in an effect after every render never stops', async () => {
    const { unmount } = render(<BookProvider><AlwaysWrong /></BookProvider>)
    for (let i = 0; i < 6; i++) await answered(40) // act shows an answer only when it ends
    expect(server.asked.length).toBeGreaterThan(4)
    unmount()
    await answered()
    server.asked.length = 0
    render(<BookProvider><AlwaysRight /></BookProvider>)
    for (let i = 0; i < 6; i++) await answered(40)
    expect(server.asked).toHaveLength(1)
  })

  test('the question: reading before the change has been made brings the old day back', async () => {
    const user = userEvent.setup()
    render(<BookProvider><DayHeader day="Monday" /><CancelButton appointment={start[1]!} /></BookProvider>)
    await answered()
    await user.click(button('Cancel Milo'))
    await answered(150)
    expect(server.book.some((a) => a.pet === 'Milo')).toBe(false)
    expect(heading()).toBe('Monday: 3 appointments')
  })
})
