import { useState } from 'react'
import type { Check } from '@/content/challenge'
import type * as Parts from './solution/data-list'

/** A load that finishes when the check says so. */
function controlled() {
  let finish: (items: string[]) => void = () => {}
  const promise = new Promise<string[]>((resolve) => { finish = resolve })
  return { load: () => promise, finish }
}

export default function checks({ DataList }: typeof Parts): Check[] {
  const names = (items: string[]) => <p>{items.join(', ')}</p>
  const loadTwo = async () => ['Ada', 'Grace']

  return [
    {
      name: 'Says when it is loading',
      run({ render, shown, expect }) {
        render(<DataList load={controlled().load}>{names}</DataList>)
        expect(shown('Loading…'), 'Show “Loading…” until the items arrive.')
      },
    },
    {
      name: 'Shows what the page’s function returns',
      async run({ render, settle, shown, expect }) {
        render(<DataList load={loadTwo}>{names}</DataList>)
        await settle()
        expect(shown('Ada, Grace'), 'When the items arrive, call the function with them and show what it returns.')
        expect(!shown('Loading…'), '“Loading…” should go away when the items arrive.')
      },
    },
    {
      name: 'Says when there is nothing to show',
      async run({ render, settle, shown, expect }) {
        render(<DataList load={async () => []}>{names}</DataList>)
        await settle()
        expect(shown('Nothing here yet.'), 'When the list is empty, show “Nothing here yet.”')
      },
    },
    {
      name: 'Says when loading fails',
      async run({ render, screen, settle, shown, expect }) {
        const fail = async (): Promise<string[]> => { throw new Error('offline') }
        render(<DataList load={fail}>{names}</DataList>)
        await settle()
        expect(screen.queryByRole('alert') !== null, 'When loading fails, show an element with role="alert".')
        expect(!shown('Loading…'), '“Loading…” should go away when loading fails.')
      },
    },
    {
      name: 'Only calls the function when there are items',
      async run({ render, settle, expect }) {
        const calls: string[][] = []
        const record = (items: string[]) => { calls.push(items); return names(items) }
        const slow = controlled()
        render(<><DataList load={slow.load}>{record}</DataList><DataList load={async () => []}>{record}</DataList></>)
        await settle()
        expect(calls.length === 0, 'The function was called before there was anything to show.')
        slow.finish(['Ada'])
        await settle()
        expect(calls.length > 0, 'The function should be called once there are items.')
        expect(calls.every((items) => items.length > 0), 'The function was called with an empty list.')
      },
    },
    {
      name: 'Keeps what the user typed when the page renders again',
      async run({ render, screen, user, settle, expect }) {
        function Page() {
          const [count, setCount] = useState(0)
          return <><button onClick={() => setCount(count + 1)}>Again</button><DataList load={loadTwo}>{(items: string[]) => <input aria-label={items[0]} />}</DataList></>
        }
        render(<Page />)
        await settle()
        await user.type(screen.getByRole('textbox'), 'note')
        await user.click(screen.getByRole('button', { name: 'Again' }))
        await settle()
        expect((screen.getByRole('textbox') as HTMLInputElement).value === 'note', 'The text box was emptied. React thinks it is a new component each time.')
      },
    },
    {
      name: 'Ignores an old answer that arrives late',
      async run({ render, screen, user, settle, shown, expect }) {
        const first = controlled()
        const second = controlled()
        function Page() {
          const [load, setLoad] = useState(() => first.load)
          return <><button onClick={() => setLoad(() => second.load)}>Switch</button><DataList load={load}>{names}</DataList></>
        }
        render(<Page />)
        await user.click(screen.getByRole('button', { name: 'Switch' }))
        second.finish(['New'])
        await settle()
        first.finish(['Old'])
        await settle()
        expect(shown('New') && !shown('Old'), 'An answer to an earlier load replaced the newer one.')
      },
    },
  ]
}
