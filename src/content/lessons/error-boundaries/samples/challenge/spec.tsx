import type { Check, CheckTools } from '@/content/challenge'
import type * as Solution from './solution/parcel-page'

type Failing = { map?: (id: string) => boolean; suggestions?: (id: string) => boolean }

/** Parts that fail when the check says so, and a report that keeps what it was sent. */
function setUp(createParcelPage: typeof Solution.createParcelPage, render: CheckTools['render'], failing: Failing = {}) {
  const reports: { message: string; where: string }[] = []
  const state = { ...failing }
  const ParcelPage = createParcelPage({
    VanMap: ({ id }) => {
      if (state.map?.(id)) throw new Error('The map service did not answer')
      return <figure aria-label="Van">The van for {id} is on Mill Lane</figure>
    },
    Suggestions: ({ id }) => {
      if (state.suggestions?.(id)) throw new Error('The shop did not answer')
      return <section aria-label="Suggestions">Packing tape for {id}</section>
    },
    report: (error, where) => { reports.push({ message: error.message, where }) },
  })
  render(<ParcelPage />)
  return { reports, state }
}

const always = () => true
const alertSays = (screen: CheckTools['screen'], words: RegExp) => screen.queryAllByRole('alert').some((a) => words.test(a.textContent ?? ''))
const suggestionsShown = (screen: CheckTools['screen'], id = 'PX-1042') => screen.queryByRole('region', { name: 'Suggestions' })?.textContent === `Packing tape for ${id}`

export default function checks({ createParcelPage }: typeof Solution): Check[] {
  return [
    {
      name: 'Shows every part when nothing fails',
      run({ render, screen, expect }) {
        setUp(createParcelPage, render)
        expect(screen.queryByRole('figure', { name: 'Van' }) !== null && suggestionsShown(screen) && screen.queryAllByRole('alert').length === 0, 'With nothing failing, the page should show the map and the suggestions, and no error message.')
      },
    },
    {
      name: 'Keeps the parcel’s status when a part fails',
      run({ render, shown, expect }) {
        setUp(createParcelPage, render, { suggestions: always })
        expect(shown('Out for delivery, 14:00–16:00'), 'The suggestions failed, and the parcel’s status went with them. Put an error boundary around each optional part, not around the status.')
      },
    },
    {
      name: 'Says what failed, with role="alert"',
      run({ render, screen, expect }) {
        setUp(createParcelPage, render, { suggestions: always })
        expect(alertSays(screen, /suggestions/i), 'When the suggestions fail, an element with role="alert" should say so, such as “The suggestions could not be shown.”')
      },
    },
    {
      name: 'Each part fails on its own',
      run({ render, screen, expect }) {
        setUp(createParcelPage, render, { map: always })
        expect(suggestionsShown(screen) && screen.queryAllByText(/map/i).length > 0, 'The map failed, and the suggestions disappeared with it. Give each optional part a boundary of its own, with a message that names it.')
      },
    },
    {
      name: 'Try again draws the part again',
      async run({ render, screen, user, expect }) {
        const { state } = setUp(createParcelPage, render, { suggestions: always })
        state.suggestions = undefined
        const button = screen.queryByRole('button', { name: 'Try again' })
        expect(button !== null, 'The message should have a button, “Try again”.')
        await user.click(button!)
        expect(suggestionsShown(screen), 'The shop answers again, but after “Try again” the suggestions are still missing. Clear the error in the boundary’s state, so that it renders its children again.')
      },
    },
    {
      name: 'Another parcel starts the boundaries again',
      async run({ render, screen, user, expect }) {
        setUp(createParcelPage, render, { suggestions: (id) => id === 'PX-1042' })
        await user.click(screen.getByRole('button', { name: 'PX-2210' }))
        expect(suggestionsShown(screen, 'PX-2210'), 'The suggestions for PX-2210 work, but the page still shows the error of PX-1042. Give the parts a key, such as key={id}, so that another parcel gets new boundaries.')
      },
    },
    {
      name: 'Reports each error once, with the components it happened in',
      run({ render, expect }) {
        const { reports } = setUp(createParcelPage, render, { suggestions: always })
        expect(reports.length === 1, `The error was reported ${reports.length} time(s). Report it once, from componentDidCatch.`)
        expect(reports[0]!.message === 'The shop did not answer' && reports[0]!.where.includes('Suggestions'), 'Report the error with info.componentStack, the second argument of componentDidCatch, so that the team can see where it happened.')
      },
    },
  ]
}
