import { act } from 'react'
import type { Check, CheckTools } from '@/content/challenge'
import type * as Solution from './solution/entry-form'

type Entry = Solution.Entry
const adult: Entry = { bibName: 'Kofi', email: 'kofi@example.com', birthDate: '1990-06-01', distance: 'marathon', phone: '07700 900123' }
const messages = {
  email: 'Enter an email address such as name@example.com.',
  age: 'Runners under 18 on race day can enter the 10 km, not the marathon.',
  taken: 'Another runner has this name on their bib. Choose another.',
}

/** A server that takes every entry, except a bib name that another runner has. */
function fakeServer() {
  const received: Entry[] = []
  const submitEntry: Solution.SubmitEntry = async (entry) => {
    received.push(entry)
    await new Promise((resolve) => setTimeout(resolve, 10))
    return entry.bibName.trim().toUpperCase() === 'ADA' ? { ok: false, errors: { bibName: messages.taken } } : { ok: true }
  }
  return { received, submitEntry }
}

export default function checks({ EntryForm }: typeof Solution): Check[] {
  function setUp(tools: CheckTools) {
    const server = fakeServer()
    tools.render(<EntryForm submitEntry={server.submitEntry} />)
    const field = (label: string) => tools.screen.getByLabelText(label) as HTMLInputElement
    /** Fills the form as a runner would: typing, picking a date and a distance. */
    async function fill(entry: Partial<Entry>) {
      const labels = { bibName: 'Name on your bib', email: 'Email', phone: 'Emergency phone' } as const
      for (const [name, value] of Object.entries(entry) as [keyof Entry, string][]) {
        if (name === 'birthDate') {
          const input = field('Date of birth')
          await act(async () => {
            Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')!.set!.call(input, value)
            input.dispatchEvent(new Event('input', { bubbles: true }))
          })
        } else if (name === 'distance') await tools.user.selectOptions(field('Distance'), value)
        else {
          await tools.user.clear(field(labels[name]))
          await tools.user.type(field(labels[name]), value)
        }
      }
    }
    async function send() {
      const button = tools.screen.queryByRole('button', { name: 'Send my entry' })
      if (button) await tools.user.click(button)
      for (let i = 0; i < 4; i++) await tools.settle()
    }
    /** What a screen reader reads for the field, besides its name. */
    const described = (label: string) => (field(label).getAttribute('aria-describedby') ?? '').split(' ')
      .map((id) => (id ? document.getElementById(id)?.textContent ?? '' : '')).join(' ').trim()
    return { server, field, fill, send, described }
  }

  return [
    {
      name: 'Says nothing while a field is typed in for the first time',
      async run(tools) {
        const { fill } = setUp(tools)
        await fill({ email: 'ada' })
        tools.expect(!tools.shown(messages.email) && !tools.shown('Enter your email address.'), 'The runner is still typing their email, and the form already says that it is wrong. Wait until they leave the field, or press Send.')
      },
    },
    {
      name: 'Checks a field when it is left',
      async run(tools) {
        const { fill } = setUp(tools)
        await fill({ email: 'ada' })
        await tools.user.tab()
        tools.expect(tools.shown(messages.email), `The runner left the email field with “ada”. Show “${messages.email}”.`)
      },
    },
    {
      name: 'Removes a message as soon as the field is right',
      async run(tools) {
        const { fill, field } = setUp(tools)
        await fill({ email: 'ada' })
        await tools.user.tab()
        tools.expect(tools.shown(messages.email), `The runner left the email field with “ada”, and no message says what is wrong. Show “${messages.email}” first.`)
        await tools.user.click(field('Email'))
        await tools.user.type(field('Email'), '@example.com')
        tools.expect(!tools.shown(messages.email), 'The email is right now, and the message is still there. Work the errors out at every render, so that a message goes as soon as its field is right.')
      },
    },
    {
      name: 'A runner under 18 on race day cannot enter the marathon',
      async run(tools) {
        const { fill, send, server } = setUp(tools)
        await fill({ ...adult, birthDate: '2010-01-01' })
        await send()
        tools.expect(server.received.length === 0 && tools.shown(messages.age), `A runner born on 1 January 2010 chose the marathon, and ${server.received.length > 0 ? 'the entry was sent' : 'nothing said why'}. Show “${messages.age}”, and send nothing.`)
      },
    },
    {
      name: 'Links each message to its field',
      async run(tools) {
        const { send, field, described } = setUp(tools)
        await send()
        const bib = field('Name on your bib')
        tools.expect(bib.getAttribute('aria-invalid') === 'true', 'After Send, the empty bib name should have aria-invalid="true".')
        tools.expect(described('Name on your bib') === 'Enter the name for your bib.', `The bib name points to “${described('Name on your bib')}” with aria-describedby. Point it to its message, “Enter the name for your bib.”, by the message’s id.`)
        tools.expect(described('Email') === 'Enter your email address.', 'The email should point to its message, “Enter your email address.”, with aria-describedby.')
      },
    },
    {
      name: 'Puts the focus on the first field to fix',
      async run(tools) {
        const { fill, send, field } = setUp(tools)
        await fill({ bibName: 'Kofi', email: 'kofi@example.com' })
        await send()
        const focused = document.activeElement?.getAttribute('aria-label') ?? (document.activeElement as HTMLElement | null)?.id
        tools.expect(document.activeElement === field('Date of birth'), `After Send, the first field to fix is the date of birth, and the focus is on ${focused ? `“${focused}”` : 'the button'}. Move the focus there.`)
      },
    },
    {
      name: 'Shows the server’s answer at its field, and keeps what was typed',
      async run(tools) {
        const { fill, send, field } = setUp(tools)
        await fill({ ...adult, bibName: 'Ada' })
        await send()
        tools.expect(tools.shown(messages.taken), `The server said that “Ada” is taken. Show “${messages.taken}” at the bib name.`)
        tools.expect(field('Email').value === adult.email && field('Emergency phone').value === adult.phone, 'After the server’s answer, what the runner typed is gone. Keep it.')
      },
    },
  ]
}
