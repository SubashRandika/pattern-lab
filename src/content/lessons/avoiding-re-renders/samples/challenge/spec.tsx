import type { Check, CheckTools } from '@/content/challenge'
import type * as Parts from './solution/workspace'

/** Orders that count how often they are read: a row reads its customer, and the summary reads every total. */
function countedOrders() {
  const rows = new Map<number, number>()
  const sums = { count: 0 }
  const data = [
    { id: 1001, customer: 'Ada', total: 30, items: ['Tea'] },
    { id: 1002, customer: 'Grace', total: 20, items: ['Cups'] },
    { id: 1003, customer: 'Alan', total: 50, items: ['Kettle'] },
    { id: 1004, customer: 'Edsger', total: 40, items: ['Mugs'] },
  ]
  const orders: Parts.Order[] = data.map(({ id, customer, total, items }) => ({
    id, items,
    get customer() { rows.set(id, (rows.get(id) ?? 0) + 1); return customer },
    get total() { sums.count++; return total },
  }))
  const reads = () => new Map(rows)
  /** The orders whose rows ran since `before`. */
  const ranSince = (before: Map<number, number>) => data.map((order) => order.id).filter((id) => rows.get(id) !== before.get(id))
  return { orders, reads, ranSince, sums: () => sums.count }
}

type Tools = Pick<CheckTools, 'screen' | 'user'>
const row = (screen: CheckTools['screen'], id: number) => screen.getByRole('button', { name: new RegExp(`^${id} `) })
const isOpen = (screen: CheckTools['screen'], id: number) => row(screen, id).getAttribute('aria-expanded') === 'true'
/** Moves the divider to the right with the keyboard, one step at a time. */
async function resize({ screen, user }: Tools, steps: number) {
  screen.getByRole('separator', { name: 'Width of the summary' }).focus()
  for (let i = 0; i < steps; i++) await user.keyboard('{ArrowRight}')
}

export default function checks({ Workspace }: typeof Parts): Check[] {
  const setUp = (render: CheckTools['render']) => {
    const counted = countedOrders()
    render(<Workspace orders={counted.orders} />)
    return counted
  }

  return [
    {
      name: 'Shows the orders and their total',
      run({ render, screen, shown, expect }) {
        setUp(render)
        const missing = ['1001 Ada', '1002 Grace', '1003 Alan', '1004 Edsger'].filter((name) => !screen.queryByRole('button', { name }))
        expect(missing.length === 0, `Each order should have a button with its number and customer. Missing: ${missing.join(', ')}.`)
        expect(shown('4 orders, €140'), 'The summary should say “4 orders, €140”.')
      },
    },
    {
      name: 'The divider changes the width of the summary',
      async run({ render, expect, ...tools }) {
        setUp(render)
        const width = () => Number(tools.screen.getByRole('separator', { name: 'Width of the summary' }).getAttribute('aria-valuenow'))
        const before = width()
        await resize(tools, 1)
        expect(width() === before + 16, `The right arrow key on the divider should make the summary 16 pixels wider, from ${before} to ${before + 16}. It is ${width()}.`)
      },
    },
    {
      name: 'Opening an order shows its items',
      async run({ render, screen, user, shown, expect }) {
        setUp(render)
        await user.click(row(screen, 1002))
        const opened = isOpen(screen, 1002) && shown('Cups')
        await user.click(row(screen, 1002))
        const closed = !isOpen(screen, 1002) && !shown('Cups')
        expect(opened && closed, 'Clicking “1002 Grace” should show “Cups”, with aria-expanded="true". Clicking it again should hide them.')
      },
    },
    {
      name: 'Resizing runs no order row',
      async run({ render, expect, ...tools }) {
        const counted = setUp(render)
        const before = counted.reads()
        await resize(tools, 3)
        const ran = counted.ranSince(before)
        expect(ran.length === 0, `Moving the divider ran the rows of ${ran.length} orders. Which component makes the list, and does it run when the width changes?`)
      },
    },
    {
      name: 'Resizing does not add up the orders again',
      async run({ render, expect, ...tools }) {
        const counted = setUp(render)
        const before = counted.sums()
        await resize(tools, 3)
        expect(counted.sums() === before, 'Moving the divider ran the summary, and it added up every order again. Which component makes the summary?')
      },
    },
    {
      name: 'Opening an order runs only its row',
      async run({ render, screen, user, expect }) {
        const counted = setUp(render)
        const before = counted.reads()
        await user.click(row(screen, 1003))
        const ran = counted.ranSince(before)
        expect(ran.length === 1 && ran[0] === 1003, `Opening order 1003 ran the rows of ${ran.length ? ran.join(', ') : 'no order'}. Only its own row needs to run.`)
      },
    },
    {
      name: 'Several orders stay open while the summary is resized',
      async run({ render, expect, ...tools }) {
        setUp(render)
        await tools.user.click(row(tools.screen, 1001))
        await tools.user.click(row(tools.screen, 1004))
        await resize(tools, 2)
        const open = [1001, 1004].filter((id) => isOpen(tools.screen, id))
        expect(open.length === 2, `After opening 1001 and 1004 and moving the divider, both should still be open. Open now: ${open.join(', ') || 'none'}.`)
      },
    },
  ]
}
