import type { Check, CheckTools } from '@/content/challenge'
import type * as Parts from './solution/booking'

type Booking = { name: string; guests: number }

/** A server that answers when the check says so. */
function server() {
  const received: Booking[] = []
  let answer: { resolve: () => void; reject: (error: Error) => void } | null = null
  return {
    received,
    save: (booking: Booking) => {
      received.push(booking)
      const sending = new Promise<void>((resolve, reject) => { answer = { resolve, reject } })
      // Code that ignores a failure is told so by a check, and not by an error in the console.
      sending.catch(() => {})
      return sending
    },
    accept: () => answer?.resolve(),
    refuse: () => answer?.reject(new Error('No table is free.')),
  }
}

export default function checks({ BookingForm }: typeof Parts): Check[] {
  const boxes = (screen: CheckTools['screen']) => screen.getAllByRole('textbox') as HTMLInputElement[]
  const fill = async ({ screen, user }: Pick<CheckTools, 'screen' | 'user'>, name: string, guests: string) => {
    const [nameField, guestsField] = boxes(screen)
    await user.type(nameField!, name)
    await user.clear(guestsField!)
    await user.type(guestsField!, guests)
  }
  const book = ({ screen, user }: Pick<CheckTools, 'screen' | 'user'>) => user.click(screen.getByRole('button'))

  return [
    {
      name: 'Every field has a label',
      run({ render, screen, expect }) {
        render(<BookingForm save={server().save} />)
        for (const name of ['Name', 'Guests']) expect(screen.queryByLabelText(name) !== null, `No field has the label “${name}”. A placeholder is not a label: it disappears as soon as somebody types.`)
      },
    },
    {
      name: 'Sends the name, and the guests as a number',
      async run({ render, expect, ...tools }) {
        const { save, received } = server()
        render(<BookingForm save={save} />)
        await fill(tools, ' Ada ', '4')
        await book(tools)
        expect(received.length === 1, 'A click on the button should call save once.')
        expect(received[0]!.name === 'Ada', `The name should be sent without spaces around it. It was “${received[0]!.name}”.`)
        expect(received[0]!.guests === 4, `The guests should be the number 4. It was ${typeof received[0]!.guests === 'string' ? 'a text' : received[0]!.guests}.`)
      },
    },
    {
      name: 'Enter in a field sends it too',
      async run({ render, screen, user, expect }) {
        const { save, received } = server()
        render(<BookingForm save={save} />)
        await user.type(boxes(screen)[0]!, 'Ada{Enter}')
        expect(received.length === 1, 'Somebody typed a name and pressed Enter, and nothing was sent. Which element makes Enter work?')
      },
    },
    {
      name: 'Sends once, however often somebody clicks',
      async run({ render, screen, user, shown, expect }) {
        const { save, received } = server()
        render(<BookingForm save={save} />)
        await fill({ screen, user }, 'Ada', '4')
        await book({ screen, user })
        expect(shown('Sending…'), 'While it is sending, the button should say “Sending…”.')
        await book({ screen, user })
        expect(received.length === 1, 'The second click sent the booking again, while the first one was still on its way.')
      },
    },
    {
      name: 'Says that the table is booked, and empties the form',
      async run({ render, screen, user, settle, expect }) {
        const { save, accept } = server()
        render(<BookingForm save={save} />)
        await fill({ screen, user }, 'Ada', '4')
        await book({ screen, user })
        accept()
        await settle()
        expect(screen.queryByRole('status')?.textContent?.includes('booked') === true, 'After the answer, show “Your table is booked.” in an element with role="status".')
        expect(boxes(screen)[0]!.value === '', 'The name should be empty, ready for the next booking.')
      },
    },
    {
      name: 'Says when it did not work',
      async run({ render, screen, user, settle, expect }) {
        const { save, refuse } = server()
        render(<BookingForm save={save} />)
        await fill({ screen, user }, 'Ada', '8')
        await book({ screen, user })
        const before = screen.queryByRole('alert')
        refuse()
        await settle()
        expect(before === null && screen.queryByRole('alert') !== null, 'The booking failed, and nobody was told. Show a message with role="alert", and only after it has failed.')
      },
    },
    {
      name: 'After a failure, everything is still there, and can be sent again',
      async run({ render, screen, user, settle, expect }) {
        const { save, received, refuse } = server()
        render(<BookingForm save={save} />)
        await fill({ screen, user }, 'Ada', '8')
        await book({ screen, user })
        refuse()
        await settle()
        expect(boxes(screen).map((box) => box.value).join() === 'Ada,8', 'The booking failed, and what somebody typed is gone. Empty the form only when it has worked.')
        await book({ screen, user })
        expect(received.length === 2, 'After a failure, another click should try again.')
      },
    },
  ]
}
