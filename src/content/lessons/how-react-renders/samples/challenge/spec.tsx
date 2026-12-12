import type { Check, CheckTools } from '@/content/challenge'
import type * as Parts from './solution/dashboard'

/** A report that counts how often React runs it. */
function counted() {
  const runs: number[] = []
  const Report = ({ year }: { year: number }) => { runs.push(year); return <h2>Report for {year}</h2> }
  return { Report, runs }
}
const press = ({ user, screen }: Pick<CheckTools, 'user' | 'screen'>, name: string) => user.click(screen.getByRole('button', { name }))

export default function checks({ Dashboard }: typeof Parts): Check[] {
  return [
    {
      name: 'Starts with the report for 2026',
      run({ render, shown, expect }) {
        render(<Dashboard Report={counted().Report} />)
        expect(shown('Report for 2026'), 'The page should start with “Report for 2026”.')
      },
    },
    {
      name: 'Shows the note while the user types',
      async run({ render, screen, user, shown, expect }) {
        render(<Dashboard Report={counted().Report} />)
        await user.type(screen.getByRole('textbox', { name: 'Note' }), 'call')
        expect(shown('Your note: call'), 'After typing “call”, the page should say “Your note: call”. If only the first letter arrives, React made a new text box after it.')
      },
    },
    {
      name: 'Typing a note does not run the report',
      async run({ render, screen, user, expect }) {
        const { Report, runs } = counted()
        render(<Dashboard Report={Report} />)
        const before = runs.length
        await user.type(screen.getByRole('textbox', { name: 'Note' }), 'c')
        expect(runs.length === before, 'One letter in the note ran the report again. Which component holds the text of the note?')
      },
    },
    {
      name: 'Shows the report for another year',
      async run({ render, shown, expect, ...tools }) {
        render(<Dashboard Report={counted().Report} />)
        await press(tools, 'Later')
        const later = shown('Report for 2027')
        await press(tools, 'Earlier')
        expect(later && shown('Report for 2026'), '“Later” should show the report for 2027, and “Earlier” the one for 2026 again.')
      },
    },
    {
      name: 'Keeps the note when the year changes',
      async run({ render, shown, expect, ...tools }) {
        render(<Dashboard Report={counted().Report} />)
        await tools.user.type(tools.screen.getByRole('textbox', { name: 'Note' }), 'c')
        await press(tools, 'Later')
        expect(shown('Your note: c'), 'The note was lost when the year changed. React keeps state only while it sees the same component in the same place.')
      },
    },
    {
      name: 'Opening the help does not run the report',
      async run({ render, shown, expect, ...tools }) {
        const { Report, runs } = counted()
        render(<Dashboard Report={Report} />)
        const before = runs.length
        await press(tools, 'Help')
        expect(shown('Choose a year to see its report.'), 'A click on “Help” should show the help.')
        expect(runs.length === before, 'Opening the help ran the report again. Who needs to know whether the help is open?')
      },
    },
    {
      name: 'A new year runs the report once',
      async run({ render, expect, ...tools }) {
        const { Report, runs } = counted()
        render(<Dashboard Report={Report} />)
        runs.length = 0
        await press(tools, 'Later')
        expect(runs.join() === '2027', `After one click on “Later”, the report should run once, for 2027. It ran for: ${runs.join(', ') || 'no year'}.`)
      },
    },
  ]
}
