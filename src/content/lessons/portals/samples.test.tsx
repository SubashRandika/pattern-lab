import { act, fireEvent, render, screen, within } from '@testing-library/react'
import { useContext } from 'react'
import { createRoot } from 'react-dom/client'
import { hydrateRoot } from 'react-dom/client'
import { renderToString } from 'react-dom/server'
import userEvent from '@testing-library/user-event'
import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { describe, expect, test, vi } from 'vitest'
import { HousekeepingScreen } from './samples/housekeeping'
import { FaultForm as FormRight } from './samples/mistake-form-right'
import { FaultForm as FormWrong } from './samples/mistake-form-wrong'
import { RoomNote as PlaceRight } from './samples/mistake-place-right'
import { RoomNote as PlaceWrong } from './samples/mistake-place-wrong'
import { Notices as ServerRight } from './samples/mistake-server-right'
import { Notices as ServerWrong } from './samples/mistake-server-wrong'
import { RoomMenu as TabRight } from './samples/mistake-tab-right'
import { RoomMenu as TabWrong } from './samples/mistake-tab-wrong'
import { Notice, SlideOver } from './samples/notice'
import { RoomRow as QuestionBubble } from './samples/question-bubble'
import { GuestNotes as QuestionOutside } from './samples/question-outside'
import { RoomMenu as Recap } from './samples/recap'
import { RoomNotes } from './samples/top-layer'
import { useOutside } from './samples/use-outside'
import { mount } from './samples/website'
import { RoomMenu as Menu1 } from './samples/menu-1'
import { RoomMenu as Menu2 } from './samples/menu-2'
import { RoomMenu as Menu3 } from './samples/menu-3'
import { RoomMenu } from './samples/room-menu'
import type { Status } from './samples/rooms'
import { ShiftContext } from './samples/shift'

type Menu = (props: { room: string; onChoose: (status: Status, by?: string) => void }) => React.ReactNode

/** Two rows in a panel that scrolls. A click on a row opens its room. */
function Screen({ Menu }: { Menu: Menu }) {
  const [log, setLog] = useState<string[]>([])
  const add = (line: string) => setLog((lines) => [...lines, line])
  return (
    <ShiftContext value="Ana">
      <section aria-label="Rooms" style={{ height: 60, overflowY: 'auto' }}>
        <ul>
          {['101', '102'].map((room) => (
            <li key={room} onClick={() => add(`open ${room}`)}>
              <button>Room {room}</button> <Menu room={room} onChoose={(status, by) => add(`${room} ${status}${by ? ` by ${by}` : ''}`)} />
            </li>
          ))}
        </ul>
      </section>
      <h2>Notes</h2>
      <p aria-label="Log">{log.join(', ')}</p>
    </ShiftContext>
  )
}

const panel = () => screen.getByRole('region', { name: 'Rooms' })
const more = (room: string) => screen.getByRole('button', { name: `More for room ${room}` })
const item = (name: string) => screen.getByRole('button', { name })
const log = () => screen.getByLabelText('Log').textContent

describe('the problem', () => {
  test('1: in the row, the menu is inside the panel that scrolls, and works', async () => {
    const user = userEvent.setup()
    render(<Screen Menu={Menu1} />)
    await user.click(more('101'))
    expect(panel().contains(item('Mark clean'))).toBe(true)
    await user.click(item('Mark clean'))
    expect(log()).toBe('101 Clean')
  })

  test('1: a click outside closes it', async () => {
    const user = userEvent.setup()
    render(<Screen Menu={Menu1} />)
    await user.click(more('101'))
    await user.click(screen.getByRole('heading', { name: 'Notes' }))
    expect(screen.queryByRole('button', { name: 'Mark clean' })).toBeNull()
  })

  test('2: in the body, the menu is out of the panel, and the check that asks the box closes it before Mark clean runs', async () => {
    const user = userEvent.setup()
    render(<Screen Menu={Menu2} />)
    await user.click(more('101'))
    expect(panel().contains(item('Mark clean'))).toBe(false)
    expect(item('Mark clean').closest('ul')!.parentElement).toBe(document.body)
    await user.click(item('Mark clean'))
    expect(log()).toBe('')
    expect(screen.queryByRole('button', { name: 'Mark clean' })).toBeNull()
  })

  test('3: the check asks the menu too, and without stopPropagation Mark clean also opens the room', async () => {
    const user = userEvent.setup()
    render(<Screen Menu={Menu3} />)
    await user.click(more('101'))
    await user.click(item('Mark clean'))
    expect(log()).toBe('101 Clean, open 101')
  })
})

describe('the menu in two trees', () => {
  test('a click on an item runs the item, goes up the page to the body and never reaches the row, and closes the menu', async () => {
    const user = userEvent.setup()
    render(<Screen Menu={RoomMenu} />)
    const heard: string[] = []
    const row = more('101').closest('li')!
    const atBody = () => heard.push('body')
    row.addEventListener('click', () => heard.push('row'))
    document.body.addEventListener('click', atBody)
    await user.click(more('101'))
    heard.length = 0
    await user.click(item('Mark clean'))
    expect(log()).toBe('101 Clean by Ana')
    expect(heard).toEqual(['body'])
    expect(screen.queryByRole('button', { name: 'Mark clean' })).toBeNull()
    document.body.removeEventListener('click', atBody)
  })

  test('a native listener on the row never hears a click in the portal, even without stopPropagation', async () => {
    const user = userEvent.setup()
    render(<Screen Menu={Menu3} />)
    const heard: string[] = []
    more('101').closest('li')!.addEventListener('click', () => heard.push('row'))
    await user.click(more('101'))
    heard.length = 0
    await user.click(item('Mark clean'))
    expect(heard).toEqual([])
    expect(log()).toBe('101 Clean, open 101')
  })

  test('focus events take React’s tree too: moving into the portal blurs the row, and then focuses it again', () => {
    const seen: string[] = []
    function Row() {
      return (
        <div onFocus={(event) => seen.push(`focus from ${event.target.textContent}`)} onBlur={(event) => seen.push(`blur to ${(event.relatedTarget as HTMLElement | null)?.textContent}, inside: ${event.currentTarget.contains(event.relatedTarget as Node)}`)}>
          <button>More</button>
          {createPortal(<button>Mark clean</button>, document.body)}
        </div>
      )
    }
    render(<Row />)
    act(() => screen.getByRole('button', { name: 'More' }).focus())
    act(() => screen.getByRole('button', { name: 'Mark clean' }).focus())
    expect(seen).toEqual(['focus from More', 'blur to Mark clean, inside: false', 'focus from Mark clean'])
  })

  test('the menu reads who is on shift through the portal', async () => {
    const user = userEvent.setup()
    render(<Screen Menu={RoomMenu} />)
    await user.click(more('102'))
    await user.click(item('Report a fault'))
    expect(log()).toBe('102 Fault reported by Ana')
  })

  test('a click outside closes it; More closes it too', async () => {
    const user = userEvent.setup()
    render(<Screen Menu={RoomMenu} />)
    await user.click(more('101'))
    await user.click(screen.getByRole('heading', { name: 'Notes' }))
    expect(screen.queryByRole('button', { name: 'Mark clean' })).toBeNull()
    await user.click(more('101'))
    expect(more('101')).toHaveAttribute('aria-expanded', 'true')
    await user.click(more('101'))
    expect(screen.queryByRole('button', { name: 'Mark clean' })).toBeNull()
    expect(log()).toBe('')
  })

  test('More is the same button in both trees: its stopPropagation keeps the row closed', async () => {
    const user = userEvent.setup()
    render(<Screen Menu={RoomMenu} />)
    await user.click(more('101'))
    expect(log()).toBe('')
  })
})

describe('the screen', () => {
  test('a click on a row opens its room; a blocked room leaves, and its menu leaves the body with it', async () => {
    const user = userEvent.setup()
    render(<HousekeepingScreen />)
    await user.click(screen.getByRole('button', { name: 'Room 104' }))
    expect(screen.getByRole('status')).toHaveTextContent('Room 104 is open')
    await user.click(more('104'))
    const menu = item('Block the room').closest('ul')!
    expect(menu.parentElement).toBe(document.body)
    fireEvent.click(item('Block the room'))
    expect(screen.queryByRole('button', { name: 'Room 104' })).toBeNull()
    expect(document.body.contains(menu)).toBe(false)
    expect(screen.getByRole('status')).toHaveTextContent('Room 104: blocked, by Ana')
  })

  test('the panel lists twelve rooms, each with its own menu', () => {
    render(<HousekeepingScreen />)
    const rooms = within(screen.getByRole('region', { name: 'Today’s rooms' })).getAllByRole('listitem')
    expect(rooms).toHaveLength(12)
    expect(screen.getAllByRole('button', { name: /^More for room/ })).toHaveLength(12)
  })

  test('marking a room clean shows its new status in the row', async () => {
    const user = userEvent.setup()
    render(<HousekeepingScreen />)
    await user.click(more('101'))
    await user.click(item('Mark clean'))
    expect(screen.getByRole('button', { name: 'Room 101' }).closest('li')).toHaveTextContent('Clean')
    await act(async () => {})
  })
})

describe('implementations', () => {
  test('basic: the notice goes to the body, out of the slide-over whose transform would frame it', () => {
    render(<SlideOver><p>Rooms</p><Notice text="Room 104: clean, by Ana" /></SlideOver>)
    expect(screen.getByText('Room 104: clean, by Ana').parentElement).toBe(document.body)
  })

  test('basic: without text there is no notice', () => {
    render(<SlideOver><Notice text="" /></SlideOver>)
    expect(document.body.querySelectorAll('p')).toHaveLength(0)
  })

  test('typescript: useOutside calls back for a press outside every part, and not for one inside a part in another tree', async () => {
    const user = userEvent.setup()
    const calls: string[] = []
    function Parts() {
      const [active, setActive] = useState(true)
      const button = useRef<HTMLButtonElement>(null)
      const layer = useRef<HTMLParagraphElement>(null)
      useOutside([button, layer], () => { calls.push('outside'); setActive(false) }, active)
      return <><button ref={button}>Inside</button>{createPortal(<p ref={layer}>Also inside</p>, document.body)}<h2>Elsewhere</h2></>
    }
    render(<Parts />)
    await user.click(screen.getByText('Inside'))
    await user.click(screen.getByText('Also inside'))
    expect(calls).toEqual([])
    await user.click(screen.getByText('Elsewhere'))
    await user.click(screen.getByText('Elsewhere'))
    expect(calls).toEqual(['outside'])
  })

  test('real world: one root fills two places of a page from the server, keeps what was there, and shares its state', async () => {
    document.body.innerHTML = '<header id="stay-header"><h1>Hotel Lark</h1></header><main><p>Our rooms</p><aside id="stay-summary"><h2>Your stay</h2></aside></main><div id="stay-app"></div>'
    const root = await act(async () => mount(document))
    expect(document.getElementById('stay-header')!.textContent).toBe('Hotel LarkYour stay: 2 nights')
    expect(document.getElementById('stay-summary')!.querySelector('h2')!.textContent).toBe('Your stay')
    const nights = screen.getByLabelText('Nights')
    await act(async () => { fireEvent.change(nights, { target: { value: '5' } }) })
    expect(screen.getByText('Your stay: 5 nights')).toBeInTheDocument()
    expect(document.getElementById('stay-app')!.childElementCount).toBe(0)
    act(() => root.unmount())
    expect(document.getElementById('stay-header')!.textContent).toBe('Hotel Lark')
    document.body.innerHTML = ''
  })

  test('a second root is another app: it has none of the context around the component that made it', async () => {
    const place = document.body.appendChild(document.createElement('div'))
    function Signed() { return <p>Checked by {useContext(ShiftContext)}</p> }
    function Maker() {
      useEffect(() => {
        const root = createRoot(place)
        root.render(<Signed />)
        return () => { setTimeout(() => root.unmount()) }
      }, [])
      return createPortal(<Signed />, document.body)
    }
    await act(async () => { render(<ShiftContext value="Ana"><Maker /></ShiftContext>) })
    expect(screen.getByText('Checked by Ana')).toBeInTheDocument()
    expect(within(place).getByText('Checked by nobody')).toBeInTheDocument()
    place.remove()
  })

  test('concept: React writes popover and popovertarget, which hand the part to the browser’s top layer', () => {
    render(<RoomNotes room="104" notes="Extra towels" />)
    const button = screen.getByRole('button', { name: 'Notes for room 104' })
    const notes = screen.getByText('Extra towels')
    expect(notes).toHaveAttribute('popover', 'auto')
    expect(button.getAttribute('popovertarget')).toBe(notes.id)
  })
})

describe('mistakes', () => {
  test('a submit button in a portal belongs to no form, so Send sends nothing', async () => {
    const user = userEvent.setup()
    const sent: string[] = []
    const bar = document.body.appendChild(document.createElement('footer'))
    render(<FormWrong room="104" bar={bar} onSend={(fault) => sent.push(fault)} />)
    await user.type(screen.getByLabelText('What is wrong in room 104?'), 'The tap drips')
    await user.click(screen.getByRole('button', { name: 'Send' }))
    expect(sent).toEqual([])
    bar.remove()
  })

  test('with the form attribute, Send sends its form from wherever it is', async () => {
    const user = userEvent.setup()
    const sent: string[] = []
    const bar = document.body.appendChild(document.createElement('footer'))
    render(<FormRight room="104" bar={bar} onSend={(fault) => sent.push(fault)} />)
    await user.type(screen.getByLabelText('What is wrong in room 104?'), 'The tap drips')
    await user.click(screen.getByRole('button', { name: 'Send' }))
    expect(sent).toEqual(['The tap drips'])
    bar.remove()
  })

  test('the server renderer refuses a portal', () => {
    expect(() => renderToString(<ServerWrong items={['Room 104: clean']} />)).toThrow('Portals are not currently supported by the server renderer. Render them conditionally so that they only appear on the client render.')
  })

  test('rendered only in the browser, the notices leave the server alone, and appear after hydration', async () => {
    const html = renderToString(<div><ServerRight items={['Room 104: clean']} /></div>)
    expect(html).toBe('<div></div>')
    const container = document.body.appendChild(document.createElement('div'))
    container.innerHTML = html
    const recoverable = vi.fn()
    await act(async () => { hydrateRoot(container, <div><ServerRight items={['Room 104: clean']} /></div>, { onRecoverableError: recoverable }) })
    expect(recoverable).not.toHaveBeenCalled()
    expect(screen.getByRole('list', { name: 'Notices' }).parentElement).toBe(document.body)
    container.remove()
  })

  test('a menu that keeps the focus on More: Tab goes to the next row, not into the menu at the end of the body', async () => {
    const user = userEvent.setup()
    render(<Screen Menu={TabWrong} />)
    await user.click(more('101'))
    await user.tab()
    expect(screen.getByRole('button', { name: 'Room 102' })).toHaveFocus()
  })

  test('a menu that takes the focus when it opens', async () => {
    const user = userEvent.setup()
    render(<Screen Menu={TabRight} />)
    await user.click(more('101'))
    expect(item('Mark clean')).toHaveFocus()
  })

  /** What the body gained since `before`, besides the container that Testing Library renders into. */
  const added = (before: Element[], container: HTMLElement) => [...document.body.children].filter((element) => element !== container && !before.includes(element))

  test('a place made for each note stays in the body after the note has gone', () => {
    const before = [...document.body.children]
    const { container, unmount } = render(<>{['101', '102', '103'].map((room) => <PlaceWrong key={room} room={room} note="Late check-out" />)}</>)
    unmount()
    const left = added(before, container)
    expect(left.map((element) => element.outerHTML)).toEqual(['<div></div>', '<div></div>', '<div></div>'])
    left.forEach((element) => element.remove())
  })

  test('a portal into the body leaves nothing behind', async () => {
    const user = userEvent.setup()
    const before = [...document.body.children]
    const { container, unmount } = render(<>{['101', '102', '103'].map((room) => <PlaceRight key={room} room={room} note="Late check-out" />)}</>)
    await user.click(screen.getByRole('button', { name: 'Note for room 102' }))
    expect(screen.getByRole('note').parentElement).toBe(document.body)
    unmount()
    expect(added(before, container)).toEqual([])
  })
})

describe('questions', () => {
  test('bubble: a click in the portal logs the button, then the row', async () => {
    const user = userEvent.setup()
    const log = vi.spyOn(console, 'log').mockImplementation(() => {})
    render(<ul><QuestionBubble /></ul>)
    await user.click(screen.getByRole('button', { name: 'Report a fault' }))
    expect(log.mock.calls.map((call) => call[0])).toEqual(['button', 'row'])
  })

  test('outside: the check asks the row, so Mark as read never runs', async () => {
    const user = userEvent.setup()
    const read = vi.fn()
    render(<QuestionOutside notes="Allergic to feathers" onRead={read} />)
    await user.click(screen.getByRole('button', { name: 'Guest notes' }))
    await user.click(screen.getByRole('button', { name: 'Mark as read' }))
    expect(read).not.toHaveBeenCalled()
    expect(screen.queryByText(/Allergic/)).toBeNull()
  })
})

describe('recap', () => {
  test('the recap menu is in the body, keeps its clicks, closes outside and after a choice', async () => {
    const user = userEvent.setup()
    const chosen: string[] = []
    const opened = vi.fn()
    render(<><div onClick={opened}><Recap onChoose={(status) => chosen.push(status)} /></div><h2>Elsewhere</h2></>)
    await user.click(screen.getByRole('button', { name: 'More' }))
    expect(item('Mark clean').closest('ul')!.parentElement).toBe(document.body)
    await user.click(item('Mark clean'))
    expect(chosen).toEqual(['Clean'])
    expect(opened).not.toHaveBeenCalled()
    expect(screen.queryByRole('button', { name: 'Mark clean' })).toBeNull()
    await user.click(screen.getByRole('button', { name: 'More' }))
    await user.click(screen.getByText('Elsewhere'))
    expect(screen.queryByRole('button', { name: 'Mark clean' })).toBeNull()
  })
})
