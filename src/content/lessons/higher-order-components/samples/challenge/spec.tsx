import { act, createRef, useState, type ReactNode, type Ref } from 'react'
import type { Check, CheckTools } from '@/content/challenge'
import type * as Solution from './solution/stock'

type FieldProps = { id: string; price?: number; className?: string; ref?: Ref<HTMLInputElement> }

export default function checks({ ShopContext, useStock, withStock }: typeof Solution): Check[] {
  function Field({ id, left, price, className, ref }: FieldProps & { left: number }) {
    return <label className={className}>{id}: {left} left, €{price} a day <input ref={ref} /></label>
  }
  const Old = withStock<FieldProps>(Field)
  function New({ id }: { id: string }) {
    return <p>{id}: {useStock(id)} left</p>
  }

  /** A page around a part, with a shop that the check controls. */
  function setUp(t: CheckTools, part: (id: string) => ReactNode) {
    const records = new Map([['Pirate', { left: 3, price: 180 }], ['Witch', { left: 1, price: 140 }]])
    const watchers = new Set<{ id: string; tell: (record: Solution.Stock) => void }>()
    const shop: Solution.Shop = {
      watch(id, tell) {
        const watcher = { id, tell }
        watchers.add(watcher)
        tell(records.get(id)!)
        return () => { watchers.delete(watcher) }
      },
    }
    function Page() {
      const [id, setId] = useState('Pirate')
      const [open, setOpen] = useState(true)
      return (
        <ShopContext value={shop}>
          <button onClick={() => setId('Witch')}>Show the witch</button>
          <button onClick={() => setOpen(false)}>Take it away</button>
          {open && part(id)}
        </ShopContext>
      )
    }
    t.render(<Page />)
    return {
      click: (name: string) => t.user.click(t.screen.getByRole('button', { name })),
      text: () => t.screen.queryByText(/ left/)?.textContent?.trim() ?? 'nothing',
      field: () => t.screen.getByRole<HTMLInputElement>('textbox'),
      change: (id: string, left: number) => act(async () => {
        records.set(id, { ...records.get(id)!, left })
        for (const watcher of [...watchers]) if (watcher.id === id) watcher.tell(records.get(id)!)
      }),
      watchers: () => watchers.size,
    }
  }

  return [
    {
      name: 'useStock gives the number, also after a change',
      async run(t) {
        const page = setUp(t, (id) => <New id={id} />)
        t.expect(page.text() === 'Pirate: 3 left', `3 pirates are left. A part with useStock says “${page.text()}”.`)
        await page.change('Pirate', 2)
        t.expect(page.text() === 'Pirate: 2 left', `Somebody hired one, and 2 are left. A part with useStock says “${page.text()}”.`)
      },
    },
    {
      name: 'useStock follows another costume',
      async run(t) {
        const page = setUp(t, (id) => <New id={id} />)
        await page.click('Show the witch')
        t.expect(page.text() === 'Witch: 1 left', `The page changed to the witch, and 1 is left. A part with useStock says “${page.text()}”.`)
      },
    },
    {
      name: 'An old part follows the number, and keeps what somebody typed',
      async run(t) {
        const page = setUp(t, (id) => <Old id={id} price={12} />)
        await t.user.type(page.field(), 'for Ann')
        await page.change('Pirate', 2)
        t.expect(page.text().includes('2 left'), `Somebody hired a pirate, and 2 are left. The old part says “${page.text()}”.`)
        t.expect(page.field().value === 'for Ann', `Somebody typed “for Ann”, and then the number changed. The field says “${page.field().value}”.`)
      },
    },
    {
      name: 'An old part gets every prop of its page',
      run(t) {
        const page = setUp(t, (id) => <Old id={id} price={12} className="wide" />)
        const name = page.field().closest('label')!.className
        t.expect(name === 'wide', `The page gave className="wide". The part got “${name}”.`)
      },
    },
    {
      name: 'The price of the page is not replaced',
      run(t) {
        const page = setUp(t, (id) => <Old id={id} price={12} />)
        t.expect(page.text().includes('€12 a day'), `The page gave the price 12. The old part says “${page.text()}”.`)
      },
    },
    {
      name: 'A ref of the page reaches the field of an old part',
      run(t) {
        const ref = createRef<HTMLInputElement>()
        setUp(t, (id) => <Old id={id} price={12} ref={ref} />)
        t.expect(ref.current instanceof HTMLInputElement, `The page gave a ref, to put the cursor into the field. The ref holds ${ref.current ? 'something else than the field' : 'nothing'}.`)
      },
    },
    {
      name: 'Nothing is watched any more when the parts are gone',
      async run(t) {
        const page = setUp(t, (id) => <><Old id={id} price={12} /><New id={id} /></>)
        await page.click('Take it away')
        t.expect(page.watchers() === 0, `Both parts are gone, and the shop still tells ${page.watchers()} watchers.`)
      },
    },
  ]
}
