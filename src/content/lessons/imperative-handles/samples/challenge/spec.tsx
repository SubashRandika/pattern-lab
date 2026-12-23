import { useRef } from 'react'
import type { Check, CheckTools } from '@/content/challenge'
import type * as Solution from './solution/code-field'

export default function checks({ CodeField }: typeof Solution): Check[] {
  /** Your locker, with a handle. With `another`, a second code field stands before it on the page. */
  function setUp(t: CheckTools, another = false) {
    const codes: string[] = []
    let read: () => Solution.CodeHandle | null = () => null
    function Page() {
      const field = useRef<Solution.CodeHandle>(null)
      return (
        <>
          {another && <section aria-label="Another locker"><CodeField onComplete={() => {}} /></section>}
          <section aria-label="Your locker"><CodeField ref={field} onComplete={(code) => codes.push(code)} /></section>
          <button onClick={() => { read = () => field.current }}>Ready</button>
          <button onClick={() => field.current?.clear()}>Clear</button>
          <button onClick={() => field.current?.focus()}>Go to the code</button>
        </>
      )
    }
    t.render(<Page />)
    const boxes = (section = 'Your locker') => [...t.screen.getByRole('region', { name: section }).querySelectorAll('input')]
    const shown = (section?: string) => boxes(section).map((box) => box.value || '_').join('')
    const press = (name: string) => t.user.click(t.screen.getByRole('button', { name }))
    const type = async (code: string, section?: string) => {
      await t.user.click(boxes(section)[0]!)
      await t.user.keyboard(code)
    }
    /** Where the focus is, in words. */
    const focused = () => {
      const at = (section: string) => boxes(section).indexOf(document.activeElement as HTMLInputElement) + 1
      if (at('Your locker')) return `digit ${at('Your locker')}`
      return another && at('Another locker') ? 'the code of another locker' : 'no digit'
    }
    return { boxes, shown, press, type, focused, codes, handle: async () => { await press('Ready'); return read() } }
  }

  return [
    {
      name: 'clear() empties every box',
      async run(t) {
        const { type, press, shown } = setUp(t)
        await type('1234')
        t.expect(shown() === '1234', `1234 was typed, and the boxes show ${shown()}.`)
        await press('Clear')
        t.expect(shown() === '____', `After clear(), the boxes show ${shown()}.`)
      },
    },
    {
      name: 'After clear(), the next key goes into the first box',
      async run(t) {
        const { type, press, focused } = setUp(t)
        await type('1234')
        await press('Clear')
        t.expect(focused() === 'digit 1', `After clear(), the focus is in ${focused()}. It should be in digit 1.`)
      },
    },
    {
      name: 'focus() goes to the first empty box, also after some digits',
      async run(t) {
        const { type, press, focused } = setUp(t)
        await type('12')
        await press('Go to the code')
        t.expect(focused() === 'digit 3', `Two digits were typed, and focus() went to ${focused()}. The first empty box is digit 3.`)
      },
    },
    {
      name: 'After clear(), a new code is the only one that counts',
      async run(t) {
        const { press, type, codes } = setUp(t)
        await type('1234')
        await press('Clear')
        await type('5678')
        t.expect(codes.join(', ') === '1234, 5678', `1234 was typed, then clear(), then 5678. onComplete got ${codes.join(', ')}.`)
      },
    },
    {
      name: 'The page gets the code with the fourth digit, and not before',
      async run(t) {
        const { type, codes } = setUp(t)
        await type('407')
        t.expect(codes.length === 0, `Three digits were typed, and onComplete already got ${codes.join(', ')}.`)
        await t.user.keyboard('1')
        t.expect(codes.join(', ') === '4071', `4071 was typed, and onComplete got ${codes.join(', ') || 'nothing'}.`)
      },
    },
    {
      name: 'The handle has clear and focus, and nothing else',
      async run(t) {
        const handle = await setUp(t).handle()
        t.expect(handle !== null, 'The ref is empty: the page gets no handle.')
        const names = handle instanceof Element ? ['the whole element'] : Object.keys(handle!).sort()
        t.expect(names.join() === 'clear,focus', `The handle should have clear and focus. It has: ${names.join(', ')}.`)
      },
    },
    {
      name: 'Two code fields on one page do not disturb each other',
      async run(t) {
        const { press, type, focused, shown } = setUp(t, true)
        await type('99', 'Another locker')
        await press('Go to the code')
        t.expect(focused() !== 'the code of another locker', 'focus() of your locker put the focus into the code of another one.')
        await press('Clear')
        t.expect(focused() !== 'the code of another locker', 'clear() of your locker put the focus into the code of another one.')
        t.expect(shown('Another locker') === '99__', `clear() of your locker changed the other code to ${shown('Another locker')}.`)
      },
    },
  ]
}
