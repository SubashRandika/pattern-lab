import { useState } from 'react'
import type { Check, CheckTools } from '@/content/challenge'
import type * as Parts from './solution/exchange'

export default function checks({ Exchange }: typeof Parts): Check[] {
  const field = (screen: CheckTools['screen'], name: string) => screen.getByRole('textbox', { name }) as HTMLInputElement
  const text = (screen: CheckTools['screen'], name: string) => field(screen, name).value
  /** The amount in a field, however it is written, or null when the field is empty. */
  const amount = (screen: CheckTools['screen'], name: string) => (text(screen, name) === '' ? null : Number(text(screen, name)))

  return [
    {
      name: 'Starts with two empty fields',
      run({ render, screen, expect }) {
        render(<Exchange rate={300} />)
        expect(text(screen, 'Euro') === '' && text(screen, 'Rupees') === '', 'Both fields should be empty at first.')
      },
    },
    {
      name: 'Euros fill in the rupees',
      async run({ render, screen, user, expect }) {
        render(<Exchange rate={300} />)
        await user.type(field(screen, 'Euro'), '10')
        expect(amount(screen, 'Rupees') === 3000, `10 euros at a rate of 300 are 3000 rupees. The field says “${text(screen, 'Rupees')}”.`)
      },
    },
    {
      name: 'Rupees fill in the euros',
      async run({ render, screen, user, expect }) {
        render(<Exchange rate={300} />)
        await user.type(field(screen, 'Rupees'), '600')
        expect(amount(screen, 'Euro') === 2, `600 rupees at a rate of 300 are 2 euros. The field says “${text(screen, 'Euro')}”.`)
      },
    },
    {
      name: 'Leaves the text alone while the user types',
      async run({ render, screen, user, expect }) {
        render(<Exchange rate={300} />)
        await user.type(field(screen, 'Euro'), '1.5')
        expect(text(screen, 'Euro') === '1.5', `After typing 1.5, the euro field says “${text(screen, 'Euro')}”. Do not rewrite the field that somebody is typing in.`)
        await user.clear(field(screen, 'Rupees'))
        await user.type(field(screen, 'Rupees'), '450')
        expect(text(screen, 'Rupees') === '450', `After typing 450, the rupee field says “${text(screen, 'Rupees')}”. Do not rewrite the field that somebody is typing in.`)
      },
    },
    {
      name: 'Without a number, the other field is empty',
      async run({ render, screen, user, expect }) {
        render(<Exchange rate={300} />)
        await user.type(field(screen, 'Euro'), 'two')
        expect(text(screen, 'Rupees') === '', `“two” is not a number, so the rupee field should be empty. It says “${text(screen, 'Rupees')}”.`)
      },
    },
    {
      name: 'Clear empties both fields',
      async run({ render, screen, user, expect }) {
        render(<Exchange rate={300} />)
        const clear = async (name: string) => {
          await user.type(field(screen, name), '30')
          await user.click(screen.getByRole('button', { name: 'Clear' }))
          return text(screen, 'Euro') === '' && text(screen, 'Rupees') === ''
        }
        expect(await clear('Euro') && await clear('Rupees'), 'After a click on Clear, both fields should be empty, whichever one was typed in.')
      },
    },
    {
      name: 'Follows a new rate',
      async run({ render, screen, user, expect }) {
        function Page() {
          const [rate, setRate] = useState(300)
          return <><Exchange rate={rate} /><button onClick={() => setRate(400)}>New rate</button></>
        }
        render(<Page />)
        await user.type(field(screen, 'Euro'), '10')
        await user.click(screen.getByRole('button', { name: 'New rate' }))
        expect(amount(screen, 'Euro') === 10 && amount(screen, 'Rupees') === 4000, 'The rate changed to 400, so 10 euros are 4000 rupees now. The amount that was typed should stay.')
      },
    },
  ]
}
