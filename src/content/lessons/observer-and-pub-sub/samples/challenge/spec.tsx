import { act, StrictMode, useState } from 'react'
import type { Check, CheckTools } from '@/content/challenge'
import type * as Solution from './solution/news'

export default function checks({ createBus, useListen }: typeof Solution): Check[] {
  /** A page with one part that listens and can be taken away. `heard` holds the event and the setting that the part had. */
  function setUp(t: CheckTools, strict = false) {
    const bus = createBus<string>(), heard: string[] = []
    let joined = 0
    const counted: Solution.Bus<string> = { tell: bus.tell, listen: (listener) => { joined++; return bus.listen(listener) } }
    function Part() {
      const [language, setLanguage] = useState('English')
      useListen(counted, (train) => { heard.push(`${train} in ${language}`) })
      return <button onClick={() => setLanguage('German')}>Speak German</button>
    }
    function Page() {
      const [open, setOpen] = useState(true)
      return <>{open && <Part />}<button onClick={() => setOpen(false)}>Take it away</button></>
    }
    t.render(strict ? <StrictMode><Page /></StrictMode> : <Page />)
    return {
      heard, joined: () => joined,
      tell: (train: string) => act(async () => bus.tell(train)),
      click: (name: string) => t.user.click(t.screen.getByRole('button', { name })),
    }
  }
  const words = (list: string[]) => list.join(', ') || 'nothing'

  return [
    {
      name: 'Everybody who listens hears an event once',
      run(t) {
        const bus = createBus<string>(), heard: string[] = []
        bus.listen((train) => { heard.push(`bell ${train}`) })
        bus.listen((train) => { heard.push(`log ${train}`) })
        bus.tell('IC 7')
        t.expect(heard.join() === 'bell IC 7,log IC 7', `A bell and a log listen, and IC 7 passes. Heard: ${words(heard)}.`)
      },
    },
    {
      name: 'Who leaves hears nothing more, and the others stay',
      run(t) {
        const bus = createBus<string>(), heard: string[] = []
        const stop = bus.listen(() => { heard.push('bell') })
        bus.listen(() => { heard.push('log') })
        stop()
        bus.tell('IC 7')
        t.expect(heard.join() === 'log', `The bell has left, and the log has not. Heard by: ${words(heard)}.`)
      },
    },
    {
      name: 'When one leaves during an event, nobody misses it',
      run(t) {
        const bus = createBus<string>(), heard: string[] = []
        const stop = bus.listen(() => { heard.push('once'); stop() })
        bus.listen(() => { heard.push('bell') })
        bus.listen(() => { heard.push('log') })
        bus.tell('IC 7')
        t.expect(heard.join() === 'once,bell,log', `Three listen, and the first leaves as soon as it hears the event. Heard by: ${words(heard)}.`)
      },
    },
    {
      name: 'When one fails, the others still hear the event',
      run(t) {
        const bus = createBus<string>(), heard: string[] = []
        const expected = new Error('The bell is broken. This error is part of the check.')
        // An error may be reported to the browser. Here it is no surprise.
        const quiet = (event: ErrorEvent) => { if (event.error === expected) event.preventDefault() }
        window.addEventListener('error', quiet)
        bus.listen(() => { throw expected })
        bus.listen(() => { heard.push('log') })
        try { bus.tell('IC 7') } catch { /* What counts is who has heard it. */ } finally { window.removeEventListener('error', quiet) }
        t.expect(heard.join() === 'log', 'The bell throws an error, and the log after it never hears of the train.')
      },
    },
    {
      name: 'A part that is gone hears nothing',
      async run(t) {
        const { heard, tell, click } = setUp(t, true)
        await tell('IC 7')
        t.expect(heard.length === 1, `In Strict Mode, one train passed, and the part heard it ${heard.length} times.`)
        await click('Take it away')
        await tell('RE 2')
        t.expect(heard.length === 1, 'The part is gone from the page, and still reacts to a train.')
      },
    },
    {
      name: 'A part reacts with its newest settings',
      async run(t) {
        const { heard, tell, click } = setUp(t)
        await click('Speak German')
        await tell('IC 7')
        t.expect(heard.join().endsWith('IC 7 in German'), `The part was set to German before the train came. It said: ${words(heard)}.`)
      },
    },
    {
      name: 'A part that renders again stays where it is',
      async run(t) {
        const { joined, click } = setUp(t)
        t.expect(joined() === 1, `The part appeared, and began to listen ${joined()} times.`)
        await click('Speak German')
        t.expect(joined() === 1, 'The part only rendered again, and has left and joined once more.')
      },
    },
  ]
}
