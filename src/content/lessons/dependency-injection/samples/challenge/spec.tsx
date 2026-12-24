import { act, StrictMode, useState } from 'react'
import type { Check, CheckTools } from '@/content/challenge'
import type * as Solution from './solution/labels'

/** A printer that remembers what happens to it. */
function createPrinter(labels: number) {
  const listeners = new Set<(labels: number) => void>()
  const printer = {
    opened: 0,
    printed: [] as string[],
    get open() { return listeners.size },
    connect(onLeft: (labels: number) => void) {
      // A listener of its own for each connection, even when a part hands over the same function twice.
      const listener = (count: number) => onLeft(count)
      printer.opened++
      listeners.add(listener)
      onLeft(labels)
      return () => { listeners.delete(listener) }
    },
    print(text: string) {
      printer.printed.push(text)
      labels--
      listeners.forEach((listener) => listener(labels))
    },
  }
  return printer
}

export default function checks({ LabelsLeft, PrintButton, PrinterProvider }: typeof Solution): Check[] {
  function setUp(t: CheckTools, strict = false) {
    const first = createPrinter(100), second = createPrinter(5)
    function Page() {
      const [now, setNow] = useState({ printer: first, open: true })
      const [count, setCount] = useState(0)
      return (
        <>
          {now.open && (
            <PrinterProvider printer={now.printer}>
              <LabelsLeft />
              <PrintButton cheese="Brie" />
              <PrintButton cheese="Gouda" />
            </PrinterProvider>
          )}
          <button onClick={() => setCount(count + 1)}>Render again</button>
          <button onClick={() => setNow({ printer: second, open: true })}>Other printer</button>
          <button onClick={() => setNow({ ...now, open: false })}>Leave</button>
        </>
      )
    }
    t.render(strict ? <StrictMode><Page /></StrictMode> : <Page />)
    return {
      first, second,
      click: (name: string) => t.user.click(t.screen.getByRole('button', { name })),
      left: (labels: number) => t.screen.queryByText(`${labels} labels left`) !== null,
    }
  }

  return [
    {
      name: 'A label goes to the printer that the page hands over',
      async run(t) {
        const { first, click } = setUp(t)
        await click('Print Brie')
        t.expect(first.printed.join() === 'Brie', `The page handed over a printer. It printed: ${first.printed.join(', ') || 'nothing'}.`)
      },
    },
    {
      name: 'The page shows how many labels this printer has left',
      async run(t) {
        const { first, left } = setUp(t)
        t.expect(left(100), 'The printer has 100 labels, and the page does not say so.')
        await act(async () => first.print('Feta'))
        t.expect(left(99), 'The printer has printed one, and the page does not say 99.')
      },
    },
    {
      name: 'Three parts share one connection',
      async run(t) {
        const { first } = setUp(t)
        t.expect(first.opened === 1, `One count and two buttons are on the page. The printer was connected ${first.opened} times.`)
      },
    },
    {
      name: 'When the page renders again, the connection stays',
      async run(t) {
        const { first, click } = setUp(t)
        const before = first.opened
        await click('Render again')
        await click('Render again')
        t.expect(before > 0 && first.opened === before, before ? `The page rendered twice more, and the printer was connected ${first.opened - before} times more.` : 'The printer of the page was never connected.')
      },
    },
    {
      name: 'With another printer, everything moves to it',
      async run(t) {
        const { first, second, click, left } = setUp(t)
        await click('Other printer')
        t.expect(second.open > 0 && left(5), 'The page handed over a printer with 5 labels, and does not show them.')
        await click('Print Gouda')
        t.expect(second.printed.join() === 'Gouda' && first.printed.length === 0, 'After the change, a label did not go to the new printer.')
      },
    },
    {
      name: 'A connection that is not needed any more is closed',
      async run(t) {
        const { first, second, click } = setUp(t, true)
        t.expect(first.open > 0, 'The printer of the page is not connected.')
        await click('Other printer')
        t.expect(first.open === 0, 'The page uses another printer, and the first one is still connected.')
        await click('Leave')
        t.expect(second.open === 0, 'The parts are gone, and the printer is still connected.')
      },
    },
    {
      name: 'Without a provider, a button complains and prints nothing',
      async run(t) {
        t.expect(t.errorFrom(<PrintButton cheese="Brie" />) !== null, 'There is no PrinterProvider, and the button is there as if it could print. Throw an error, so that nobody uses the wrong printer by accident.')
      },
    },
  ]
}
