import { useState } from 'react'
import type { Check, CheckTools } from '@/content/challenge'
import type * as Solution from './solution/room-menu'

export default function checks({ RoomMenu, ShiftContext }: typeof Solution): Check[] {
  /** Three rooms in a panel that scrolls. A click on a row opens its room. */
  function Page() {
    const [log, setLog] = useState<string[]>([])
    const add = (line: string) => setLog((lines) => [...lines, line])
    return (
      <ShiftContext value="Ana">
        <section aria-label="Today’s rooms" style={{ height: 80, overflowY: 'auto' }}>
          <ul>
            {['101', '102', '103'].map((room) => (
              <li key={room} onClick={() => add(`Room ${room} is open`)}>
                <button>Room {room}</button> <RoomMenu room={room} onChoose={(status, by) => add(`Room ${room}: ${status}, by ${by}`)} />
              </li>
            ))}
          </ul>
        </section>
        <h2>Notes</h2>
        <p aria-label="What happened">{log.join('. ')}</p>
      </ShiftContext>
    )
  }

  function setUp(t: CheckTools) {
    t.render(<Page />)
    const happened = () => t.screen.getByLabelText('What happened').textContent ?? ''
    const items = () => t.screen.queryAllByRole('button', { name: 'Mark clean' })
    const open = async (room: string) => {
      const more = t.screen.queryByRole('button', { name: `More for room ${room}` })
      t.expect(more !== null, `There is no button named “More for room ${room}”.`)
      await t.user.click(more!)
      t.expect(items().length === 1, `After a click on More for room ${room}, the menu should show Mark clean once, and shows it ${items().length} times.`)
      return { more: more!, item: items()[0]! }
    }
    return { happened, items, open }
  }

  return [
    {
      name: 'The menu is not inside the panel that scrolls',
      async run(t) {
        const { open } = setUp(t)
        const { item } = await open('103')
        const panel = t.screen.getByRole('region', { name: 'Today’s rooms' })
        t.expect(!panel.contains(item), 'The menu is inside the panel, so the panel cuts off the menus of its last rows.')
      },
    },
    {
      name: 'Choosing does what it says, and does not open the room',
      async run(t) {
        const { open, happened } = setUp(t)
        const { item } = await open('101')
        item.click()
        await t.settle()
        t.expect(happened().includes('Room 101: Clean'), `Mark clean was clicked, and what happened is “${happened()}”.`)
        t.expect(!happened().includes('Room 101 is open'), 'Mark clean was clicked, and the room opened too: the click went on to the row.')
      },
    },
    {
      name: 'A whole click on an item works, and a press outside closes the menu',
      async run(t) {
        const { open, happened, items } = setUp(t)
        const first = await open('101')
        await t.user.click(first.item)
        t.expect(happened().includes('Room 101: Clean'), 'Mark clean was pressed and released, and nothing was marked: the menu closed before the click.')
        await open('102')
        await t.user.click(t.screen.getByRole('heading', { name: 'Notes' }))
        t.expect(items().length === 0, 'A click on the heading outside the menu left the menu open.')
      },
    },
    {
      name: 'Escape closes the menu and gives the focus back to More',
      async run(t) {
        const { open, items } = setUp(t)
        const { more, item } = await open('102')
        item.focus()
        await t.user.keyboard('{Escape}')
        t.expect(items().length === 0, 'Escape was pressed in the menu, and the menu stayed open.')
        t.expect(document.activeElement === more, 'The menu closed, and the focus did not go back to More.')
      },
    },
    {
      name: 'Opening the menu puts the focus on its first item',
      async run(t) {
        const { open } = setUp(t)
        const { item } = await open('101')
        t.expect(document.activeElement === item, 'The menu opened, and Mark clean does not have the focus. The Tab key would go to the next row first.')
      },
    },
    {
      name: 'The menu says who is on shift',
      async run(t) {
        const { open, happened } = setUp(t)
        const { item } = await open('103')
        item.click()
        await t.settle()
        t.expect(happened().includes('Room 103: Clean, by Ana'), `Ana is on shift, and what happened is “${happened()}”.`)
      },
    },
    {
      name: 'Opening the menu of another room closes the first',
      async run(t) {
        const { open, items } = setUp(t)
        await open('101')
        const other = t.screen.getByRole('button', { name: 'More for room 102' })
        await t.user.click(other)
        t.expect(items().length === 1, `More for room 102 was clicked with the menu of room 101 open, and ${items().length} menus are open.`)
      },
    },
  ]
}
