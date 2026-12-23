import { act, fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { StrictMode, useImperativeHandle, useLayoutEffect, useRef, type Ref } from 'react'
import { renderToString } from 'react-dom/server'
import { describe, expect, test, vi } from 'vitest'
import { LockerPage as Page1 } from './samples/code-1'
import { LockerPage as Page2 } from './samples/code-2'
import { CodeField, type CodeHandle } from './samples/code-field'
import { HelpPage } from './samples/film'
import { LockerPage } from './samples/locker-page'
import { FindLocker } from './samples/locker-wall'
import { OpenLocker as KeyRight } from './samples/mistake-key-right'
import { OpenLocker as KeyWrong } from './samples/mistake-key-wrong'
import { ExtendLocker as ListRight } from './samples/mistake-list-right'
import { ExtendLocker as ListWrong } from './samples/mistake-list-wrong'
import { LockerPrices as PropRight } from './samples/mistake-prop-right'
import { LockerPrices as PropWrong } from './samples/mistake-prop-wrong'
import { StaffDoor as SignalRight } from './samples/mistake-signal-right'
import { StaffDoor as SignalWrong } from './samples/mistake-signal-wrong'
import { Kiosk } from './samples/question-both'
import { Locker } from './samples/question-list'
import { LockerSize } from './samples/question-spot'
import { NoteField, type NoteHandle } from './samples/recap'

const box = (n: number) => screen.getByRole<HTMLInputElement>('textbox', { name: `Digit ${n}` })
const shown = () => [1, 2, 3, 4].map((n) => box(n).value || '_').join('')
const press = (user: ReturnType<typeof userEvent.setup>, name: string) => user.click(screen.getByRole('button', { name }))

describe('the problem', () => {
  test('1: after a wrong code the boxes stay full, and the focus stays in the last', async () => {
    const user = userEvent.setup()
    render(<Page1 />)
    await user.click(box(1))
    await user.keyboard('1234')
    expect(screen.getByRole('alert')).toHaveTextContent('Wrong code. Try again.')
    expect(shown()).toBe('1234')
    expect(box(4)).toHaveFocus()
  })
  test('2: emptied by hand, the boxes are full again at once: React writes its digits back', async () => {
    const user = userEvent.setup()
    render(<Page2 />)
    await user.click(box(1))
    await user.keyboard('1234')
    expect(shown()).toBe('1234')
    expect(box(1)).toHaveFocus()
  })
})

describe('the handle', () => {
  function Counted({ ref, n, list }: { ref?: Ref<{ n: () => number }>; n: number; list?: unknown[] }) {
    // eslint-disable-next-line react-hooks/exhaustive-deps -- the list is what this test changes
    useImperativeHandle(ref, () => ({ n: () => n }), list)
    return null
  }
  test('without a list it is new at every render; with [] it is the first; with a value it follows it', () => {
    const ref = { current: null as { n: () => number } | null }
    const { rerender, unmount } = render(<Counted ref={ref} n={1} />)
    let before = ref.current
    rerender(<Counted ref={ref} n={1} />)
    expect(ref.current).not.toBe(before)
    unmount()
    expect(ref.current).toBeNull()

    const empty = render(<Counted ref={ref} n={1} list={[]} />)
    before = ref.current
    empty.rerender(<Counted ref={ref} n={2} list={[]} />)
    expect(ref.current).toBe(before)
    expect(ref.current!.n()).toBe(1)
    empty.unmount()

    const named = render(<Counted ref={ref} n={1} list={[1]} />)
    before = ref.current
    named.rerender(<Counted ref={ref} n={1} list={[1]} />)
    expect(ref.current).toBe(before)
    named.rerender(<Counted ref={ref} n={2} list={[2]} />)
    expect(ref.current).not.toBe(before)
    expect(ref.current!.n()).toBe(2)
  })
  test('the page has it in its own effects, and gets two methods and no element', () => {
    let early: CodeHandle | null = null
    function Page() {
      const field = useRef<CodeHandle>(null)
      useLayoutEffect(() => { early = field.current }, [])
      return <CodeField ref={field} onComplete={() => {}} />
    }
    render(<Page />)
    expect(Object.keys(early!)).toEqual(['clear', 'focus'])
    expect(early).not.toBeInstanceOf(Element)
  })
  test('nothing makes a handle on the server', () => {
    const make = vi.fn()
    function Part({ ref }: { ref?: Ref<object> }) { useImperativeHandle(ref, make); return <p>Part</p> }
    expect(renderToString(<Part ref={{ current: null }} />)).toBe('<p>Part</p>')
    expect(make).not.toHaveBeenCalled()
  })
})

describe('implementations', () => {
  test('the page: focus() goes to the gap, clear() empties, and the right code opens', async () => {
    const user = userEvent.setup()
    render(<StrictMode><LockerPage /></StrictMode>)
    await press(user, 'Locker 17')
    expect(box(1)).toHaveFocus()
    await user.keyboard('407')
    await press(user, 'Locker 12')
    expect(box(4)).toHaveFocus()
    await user.keyboard('2')
    expect(shown()).toBe('____')
    expect(box(1)).toHaveFocus()
    await user.keyboard('4x071')
    expect(screen.getByRole('status')).toHaveTextContent('Locker 12 is open.')
  })
  test('recap: clear() empties the note and focuses it', async () => {
    const user = userEvent.setup()
    const note = { current: null as NoteHandle | null }
    render(<NoteField ref={note} />)
    await user.type(screen.getByRole('textbox'), 'Blue bag')
    act(() => { (document.activeElement as HTMLElement).blur(); note.current!.clear() })
    expect(screen.getByRole('textbox')).toHaveValue('')
    expect(screen.getByRole('textbox')).toHaveFocus()
  })
  test('film: the page can play and pause, and nothing else', () => {
    const play = vi.spyOn(HTMLMediaElement.prototype, 'play').mockResolvedValue()
    const pause = vi.spyOn(HTMLMediaElement.prototype, 'pause').mockImplementation(() => {})
    render(<HelpPage />)
    fireEvent.click(screen.getByRole('button', { name: 'Play' }))
    fireEvent.click(screen.getByRole('button', { name: 'Pause' }))
    expect(play).toHaveBeenCalledOnce()
    expect(pause).toHaveBeenCalledOnce()
  })
  test('wall: show() scrolls to a locker, and says when there is none', async () => {
    const user = userEvent.setup()
    const into = vi.fn(function (this: Element) { return this.textContent })
    Element.prototype.scrollIntoView = into
    render(<FindLocker lockers={[1, 2, 3]} />)
    await user.type(screen.getByLabelText('Your locker'), '2')
    await press(user, 'Show it')
    expect(into).toHaveReturnedWith('Locker 2')
    expect(screen.getByRole('alert')).toBeEmptyDOMElement()
    await user.clear(screen.getByLabelText('Your locker'))
    await user.type(screen.getByLabelText('Your locker'), '9')
    await press(user, 'Show it')
    expect(screen.getByRole('alert')).toHaveTextContent('There is no locker 9 here.')
    Reflect.deleteProperty(Element.prototype, 'scrollIntoView')
  })
})

describe('mistakes', () => {
  test('prop: closed from the inside, the page still says Hide, and the next click does nothing', async () => {
    const user = userEvent.setup()
    const { unmount } = render(<PropWrong />)
    await press(user, 'Show prices')
    await press(user, 'Close')
    await press(user, 'Hide prices')
    expect(screen.queryByText(/€4 a day/)).not.toBeInTheDocument()
    unmount()
    render(<PropRight />)
    await press(user, 'Show prices')
    await press(user, 'Close')
    await press(user, 'Show prices')
    expect(screen.getByText(/€4 a day/)).toBeInTheDocument()
  })
  test.each([['wrong', ListWrong, 'Yours for 1 more'], ['right', ListRight, 'Yours for 3 more']])('list, %s: three days are typed', async (_, Extend, message) => {
    const user = userEvent.setup()
    render(<Extend />)
    fireEvent.change(screen.getByRole('spinbutton'), { target: { value: '3' } })
    await press(user, 'Extend')
    expect(screen.getByRole('status')).toHaveTextContent(message)
  })
  test.each([['wrong', SignalWrong, '5678'], ['right', SignalRight, '']])('signal, %s: the second wrong PIN', async (_, Door, left) => {
    const user = userEvent.setup()
    render(<Door />)
    const pin = screen.getByRole('textbox', { name: 'PIN' })
    await user.type(pin, '1234')
    await press(user, 'Open')
    expect(pin).toHaveValue('')
    expect(pin).toHaveFocus()
    await user.type(pin, '5678')
    await press(user, 'Open')
    expect(pin).toHaveValue(left)
  })
  test('key: the boxes are empty, and the focus is lost', async () => {
    const user = userEvent.setup()
    const { unmount } = render(<KeyWrong />)
    await user.click(box(1))
    await user.keyboard('1234')
    expect(shown()).toBe('____')
    expect(document.body).toHaveFocus()
    await user.keyboard('4')
    expect(shown()).toBe('____')
    unmount()
    render(<KeyRight />)
    await user.click(box(1))
    await user.keyboard('1234')
    expect(shown()).toBe('____')
    await user.keyboard('4')
    expect(shown()).toBe('4___')
  })
})

describe('questions', () => {
  test('list: an empty list counts no bags', async () => {
    const user = userEvent.setup()
    const log = vi.spyOn(console, 'log').mockImplementation(() => {})
    render(<Locker />)
    await press(user, '0 bags')
    await press(user, '1 bags')
    await press(user, 'Pay')
    expect(log.mock.calls).toEqual([[0]])
    log.mockRestore()
  })
  test('both: after 1 and 2, clear() goes to the first box, and focus() still sees the old digits', async () => {
    const user = userEvent.setup()
    const log = vi.spyOn(console, 'log').mockImplementation(() => {})
    render(<Kiosk />)
    await user.click(box(1))
    await user.keyboard('12')
    await press(user, 'Start again')
    expect(log.mock.calls).toEqual([['Digit 1'], ['Digit 3']])
    log.mockRestore()
  })
  test('spot: the page does not follow the bags', async () => {
    const user = userEvent.setup()
    render(<LockerSize />)
    await press(user, 'Add a bag')
    expect(screen.getByText('A small locker will do')).toBeInTheDocument()
  })
})
