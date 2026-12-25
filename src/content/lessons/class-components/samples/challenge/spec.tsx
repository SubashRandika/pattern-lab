import { act, useState, type ComponentType } from 'react'
import type { Check, CheckTools } from '@/content/challenge'
import type * as Solution from './solution/ticket'

export default function checks({ Ticket }: { Ticket: ComponentType<Solution.TicketProps> }): Check[] {
  /** A page with one ticket, and a rink that the check controls. */
  function setUp(t: CheckTools) {
    const pairs = new Map([[38, 5], [42, 2]])
    const watchers = new Set<{ size: number; tell: (left: number) => void }>()
    const done: (() => void)[] = []
    let watched = 0
    const rink: Solution.Rink = {
      watch(size, tell) {
        const watcher = { size, tell }
        watched++
        watchers.add(watcher)
        tell(pairs.get(size)!)
        return () => { watchers.delete(watcher) }
      },
      reserve: () => new Promise((resolve) => { done.push(resolve) }),
    }
    function Page() {
      const [size, setSize] = useState(38)
      const [open, setOpen] = useState(true)
      return (
        <>
          <button onClick={() => setSize(42)}>To size 42</button>
          <button onClick={() => setOpen(false)}>Take the ticket away</button>
          {open && <Ticket rink={rink} size={size} />}
        </>
      )
    }
    t.render(<Page />)
    return {
      click: (name: string) => t.user.click(t.screen.getByRole('button', { name })),
      name: () => t.screen.getByLabelText<HTMLInputElement>('Name'),
      left: () => t.screen.queryByText(/pairs left/)?.textContent ?? 'nothing',
      status: () => t.screen.getByRole('status').textContent,
      change: (size: number, left: number) => act(async () => {
        pairs.set(size, left)
        for (const watcher of [...watchers]) if (watcher.size === size) watcher.tell(left)
      }),
      answer: () => act(async () => { for (const resolve of done.splice(0)) resolve() }),
      watchers: () => watchers.size, watched: () => watched,
    }
  }

  return [
    {
      name: 'The ticket shows the pairs that are left, also after a change',
      async run(t) {
        const page = setUp(t)
        t.expect(page.left() === '5 pairs left', `There are 5 pairs of size 38. The ticket says: ${page.left()}.`)
        await page.change(38, 4)
        t.expect(page.left() === '4 pairs left', `Somebody took a pair, and 4 are left. The ticket says: ${page.left()}.`)
      },
    },
    {
      name: 'Another size shows its own number',
      async run(t) {
        const page = setUp(t)
        await page.click('To size 42')
        t.expect(page.left() === '2 pairs left', `The size changed to 42, which has 2 pairs. The ticket says: ${page.left()}.`)
      },
    },
    {
      name: 'Nothing is watched any more when the ticket is gone',
      async run(t) {
        const page = setUp(t)
        await page.click('To size 42')
        await page.click('Take the ticket away')
        t.expect(page.watchers() === 0, `The ticket is gone, and the rink still tells ${page.watchers()} watchers.`)
      },
    },
    {
      name: 'The message names the size that was reserved',
      async run(t) {
        const page = setUp(t)
        await page.click('Reserve')
        await page.click('To size 42')
        await page.answer()
        t.expect(page.status() === 'Size 38 is reserved', `Size 38 was reserved, and then the page changed to 42. The message says: ${page.status() || 'nothing'}.`)
      },
    },
    {
      name: 'The button clears the name',
      async run(t) {
        const page = setUp(t)
        await t.user.type(page.name(), 'Ann')
        await page.click('Clear the name')
        t.expect(page.name().value === '', `After a click on “Clear the name”, the field still says “${page.name().value}”.`)
      },
    },
    {
      name: 'The name stays when the size or the number changes',
      async run(t) {
        const page = setUp(t)
        await t.user.type(page.name(), 'Ann')
        await page.change(38, 4)
        await page.click('To size 42')
        t.expect(page.name().value === 'Ann', `Somebody typed “Ann”, and then the number and the size changed. The field says “${page.name().value}”.`)
      },
    },
    {
      name: 'Typing a name does not start the watching again',
      async run(t) {
        const page = setUp(t)
        await t.user.type(page.name(), 'Ann')
        t.expect(page.watched() === 1, `The ticket appeared, and somebody typed three letters. The rink was asked ${page.watched()} times.`)
      },
    },
  ]
}
