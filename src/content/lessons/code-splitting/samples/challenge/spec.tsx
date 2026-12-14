import type { Check, CheckTools } from '@/content/challenge'
import type * as Parts from './solution/report'

function SalesChart() {
  return <figure aria-label="Sales chart" />
}

/** A loader that the check controls: it counts its calls, and the chart arrives when the check says so. */
function fakeLoader() {
  let arrive!: () => void
  const arrived = new Promise<void>((resolve) => { arrive = resolve })
  const loader = { calls: 0, arrive: () => arrive(), load: () => { loader.calls++; return arrived.then(() => ({ default: SalesChart })) } }
  return loader
}

export default function checks({ createReportPage }: typeof Parts): Check[] {
  // No check renders the page again after the chart has arrived: in the test tools, a lazy component made while rendering would never settle.
  const button = (screen: CheckTools['screen']) => screen.getByRole('button', { name: /the chart$/ })
  const setUp = (render: CheckTools['render']) => {
    const loader = fakeLoader()
    const ReportPage = createReportPage(loader.load)
    render(<ReportPage />)
    return loader
  }
  const chartShown = async ({ settle, screen }: Pick<CheckTools, 'settle' | 'screen'>, loader: ReturnType<typeof fakeLoader>) => {
    loader.arrive()
    await settle()
    return screen.queryByRole('figure', { name: 'Sales chart' }) !== null
  }

  return [
    {
      name: 'Loads nothing at the start',
      run({ render, expect }) {
        const loader = setUp(render)
        expect(loader.calls === 0, `The chart was loaded ${loader.calls} time(s) before anyone asked for it. Only load it when it is wanted, or likely to be.`)
      },
    },
    {
      name: 'Says that the chart is loading',
      async run({ render, screen, user, expect }) {
        setUp(render)
        await user.click(button(screen))
        const status = screen.queryByRole('status')
        expect(!!status && /loading/i.test(status.textContent ?? ''), 'While the chart loads, an element with role="status" should say so, such as “Loading the chart…”.')
      },
    },
    {
      name: 'Shows the chart when it arrives',
      async run({ render, screen, user, settle, expect }) {
        const loader = setUp(render)
        await user.click(button(screen))
        expect(await chartShown({ settle, screen }, loader), 'The code of the chart arrived, but the chart is not on the page.')
      },
    },
    {
      name: 'The notes stay on the page while the chart loads',
      async run({ render, screen, user, expect }) {
        setUp(render)
        await user.type(screen.getByRole('textbox', { name: 'Notes' }), 'Good month')
        await user.click(button(screen))
        const notes = screen.queryByRole('textbox', { name: 'Notes' }) as HTMLTextAreaElement | null
        expect(!!notes && notes.value === 'Good month', 'While the chart loads, the notes disappeared from the page. Put the Suspense boundary around the chart only.')
      },
    },
    {
      name: 'Starts loading when the button is about to be used',
      async run({ render, screen, user, expect }) {
        const loader = setUp(render)
        await user.hover(button(screen))
        if (loader.calls === 0) button(screen).focus()
        expect(loader.calls > 0, 'Pointing at the button, or moving the focus to it, should start loading the chart, before the click.')
      },
    },
    {
      name: 'Loads the chart only once',
      async run({ render, screen, user, settle, expect }) {
        const loader = setUp(render)
        await user.hover(button(screen))
        await user.click(button(screen))
        await chartShown({ settle, screen }, loader)
        expect(loader.calls === 1, `The chart was loaded ${loader.calls} times. Once is enough: keep the promise, and let lazy use the same one.`)
      },
    },
    {
      name: 'Typing a note while the chart loads does not load it again',
      async run({ render, screen, user, expect }) {
        const loader = setUp(render)
        await user.click(button(screen))
        const before = loader.calls
        const notes = screen.queryByRole('textbox', { name: 'Notes' })
        expect(!!notes, 'While the chart loads, the notes are hidden, so nobody can type in them. Put the Suspense boundary around the chart only.')
        await user.type(notes!, 'Good')
        expect(loader.calls === before, `Typing four letters loaded the chart ${loader.calls - before} more time(s). Make the lazy component once, outside ReportPage: a new one at every render loads again.`)
      },
    },
  ]
}
