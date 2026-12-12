import { useState } from 'react'
import type { Check, CheckTools } from '@/content/challenge'
import type * as Parts from './solution/size-picker'

const sizes = ['S', 'M', 'L']

/** The sizes that are shown as chosen. */
const pressed = (screen: CheckTools['screen']) => sizes.filter((size) => screen.queryByRole('button', { name: size })?.getAttribute('aria-pressed') === 'true').join(', ')
const button = (screen: CheckTools['screen'], name: string) => screen.getByRole('button', { name })

export default function checks({ SizePicker }: typeof Parts): Check[] {
  return [
    {
      name: 'Starts with the default value',
      run({ render, screen, expect }) {
        render(<SizePicker sizes={sizes} defaultValue="M" />)
        expect(pressed(screen) === 'M', 'With defaultValue="M" and no value, M should be chosen at first.')
      },
    },
    {
      name: 'Remembers the choice itself when the page gives no value',
      async run({ render, screen, user, expect }) {
        render(<SizePicker sizes={sizes} />)
        await user.click(button(screen, 'L'))
        expect(pressed(screen) === 'L', 'Without a value, a click on L should choose L.')
      },
    },
    {
      name: 'Reports every choice, once',
      async run({ render, screen, user, expect }) {
        const reported: string[] = []
        const report = (size: string) => { reported.push(size) }
        render(<SizePicker sizes={sizes} onChange={report} />)
        await user.click(button(screen, 'S'))
        expect(reported.join() === 'S', 'A click on S should call onChange once, with “S”. It should not be called before a click.')
        reported.length = 0
        render(<SizePicker sizes={['XL']} value="" onChange={report} />)
        await user.click(button(screen, 'XL'))
        expect(reported.join() === 'XL', 'A click should call onChange also when the page gives a value.')
      },
    },
    {
      name: 'Shows the value that the page gives',
      run({ render, screen, expect }) {
        render(<SizePicker sizes={sizes} value="L" onChange={() => {}} />)
        expect(pressed(screen) === 'L', 'With value="L", L should be chosen.')
      },
    },
    {
      name: 'Follows the page when the value changes',
      async run({ render, screen, user, expect }) {
        function Page() {
          const [size, setSize] = useState('S')
          return <><SizePicker sizes={sizes} value={size} onChange={setSize} /><button onClick={() => setSize('L')}>Largest</button></>
        }
        render(<Page />)
        await user.click(button(screen, 'Largest'))
        expect(pressed(screen) === 'L', 'The page changed the value to L, but the picker still shows something else.')
      },
    },
    {
      name: 'Does not change when the page refuses',
      async run({ render, screen, user, expect }) {
        render(<SizePicker sizes={sizes} value="S" onChange={() => {}} />)
        await user.click(button(screen, 'L'))
        expect(pressed(screen) === 'S', 'The page kept the value S, but the picker shows another size after a click. With a value, the page decides.')
      },
    },
    {
      name: 'Treats an empty value as a value',
      async run({ render, screen, user, expect }) {
        render(<SizePicker sizes={sizes} value="" onChange={() => {}} />)
        await user.click(button(screen, 'M'))
        expect(pressed(screen) === '', 'With value="", the page says that nothing is chosen. The picker should not choose something itself.')
      },
    },
  ]
}
