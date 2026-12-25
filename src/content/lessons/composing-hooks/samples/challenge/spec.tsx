import { useEffect, useState } from 'react'
import type { Check, CheckTools } from '@/content/challenge'
import type * as Parts from './solution/draft'

type Save = Parts.Save
/** Long enough that a slow computer, which can stop for 300 ms, does not look like a writer who pauses. */
const delay = 500

/** Lets time pass, in small steps, so that React shows each change as a browser would. A step in which the computer stood still counts as `longest`. */
async function wait({ settle }: Pick<CheckTools, 'settle'>, ms: number, longest = 50) {
  for (let left = ms; left > 0;) {
    const from = Date.now()
    await settle()
    left -= Math.min(Date.now() - from, longest)
  }
}

/** A server that notes each text it is sent. With `hold`, each save waits until it is let go. */
function server({ hold = false } = {}) {
  const saves: string[] = []
  const waiting: (() => void)[] = []
  const save: Save = async (text) => {
    saves.push(text)
    if (hold) await new Promise<void>((resolve) => waiting.push(resolve))
    else await new Promise((resolve) => setTimeout(resolve, 10))
  }
  return { saves, save, letGo: () => waiting.splice(0).forEach((resolve) => resolve()) }
}

/** Says whether the browser would warn before the page is left. */
function warns() {
  const event = new Event('beforeunload', { cancelable: true })
  window.dispatchEvent(event)
  return event.defaultPrevented
}

/** Makes the browser say whether it is online, as it does itself: first the value, then the event. */
function connection(online: boolean, tell = true) {
  Object.defineProperty(navigator, 'onLine', { configurable: true, get: () => online })
  if (tell) window.dispatchEvent(new Event(online ? 'online' : 'offline'))
}
const restore = () => { connection(true, false); Reflect.deleteProperty(navigator, 'onLine') }

/** Counts the listeners for leaving and for the connection that are added and removed on window while `run` is busy. */
async function listeners(run: (count: { added: number; removed: number }) => Promise<void>) {
  const { addEventListener, removeEventListener } = window
  const count = { added: 0, removed: 0 }
  const about = (type: unknown) => type === 'beforeunload' || type === 'online' || type === 'offline'
  window.addEventListener = (...args: unknown[]) => { if (about(args[0])) count.added++; Reflect.apply(addEventListener, window, args) }
  window.removeEventListener = (...args: unknown[]) => { if (about(args[0])) count.removed++; Reflect.apply(removeEventListener, window, args) }
  try { await run(count) } finally { Object.assign(window, { addEventListener, removeEventListener }) }
}

export default function checks({ useDraft }: typeof Parts): Check[] {
  function Letter({ save }: { save: Save }) {
    const { text, setText, status } = useDraft(save, delay)
    return <><label>Letter <textarea value={text} onChange={(event) => setText(event.target.value)} /></label><p>Status: {status}</p></>
  }
  /** Types into the letter. Without a click first, which takes long enough to look like a pause. */
  const type = ({ user, screen }: Pick<CheckTools, 'user' | 'screen'>, text: string) => {
    const box = screen.getByRole('textbox', { name: 'Letter' })
    box.focus()
    return user.type(box, text, { skipClick: true })
  }
  const list = (saves: string[]) => (saves.length ? saves.map((text) => `“${text}”`).join(', ') : 'nothing')

  return [
    {
      name: 'Saves the latest text after a pause, once',
      async run(tools) {
        const { saves, save } = server()
        tools.render(<Letter save={save} />)
        // Each gap is shorter than the pause, and together they are longer. On a slow computer they must not grow.
        await type(tools, 'De')
        for (const more of ['ar', ' M', 's ', 'Ng']) {
          await wait(tools, delay * 0.27, Infinity)
          await type(tools, more)
        }
        tools.expect(saves.length === 0, `The letter was saved while it was still being written: ${list(saves)}. Wait for a pause of ${delay} ms.`)
        await wait(tools, delay * 1.5)
        tools.expect(saves.length === 1 && saves[0] === 'Dear Ms Ng', `After a pause, the letter should be saved once, as “Dear Ms Ng”. The server got ${list(saves)}. The wait starts again with each change.`)
        tools.expect(tools.shown('Status: saved'), 'After the save, `status` should be “saved”.')
      },
    },
    {
      name: 'Saves while the page runs a clock',
      async run(tools) {
        const { saves, save } = server()
        function Busy() {
          const [, setTick] = useState(0)
          useEffect(() => {
            const timer = setInterval(() => setTick((n) => n + 1), 10)
            return () => clearInterval(timer)
          }, [])
          // A new function at every render, as pages often have.
          return <Letter save={(text) => save(text)} />
        }
        tools.render(<Busy />)
        await type(tools, 'Dear')
        await wait(tools, delay * 1.5)
        tools.expect(saves.at(-1) === 'Dear', `The page runs every 10 ms, and gives a new \`save\` each time. The letter was never saved. A new function should not start the wait again: read \`save\` with \`useEffectEvent\`.`)
      },
    },
    {
      name: 'Waits for the connection',
      async run(tools) {
        const { saves, save } = server()
        connection(false, false)
        try {
          tools.render(<Letter save={save} />)
          await type(tools, 'Dear')
          await wait(tools, delay * 1.5)
          tools.expect(saves.length === 0, `There is no connection, and the letter was sent anyway: ${list(saves)}. Use \`useOnline\`, and pause the saving while it is false.`)
          connection(true)
          await wait(tools, delay * 1.5)
          tools.expect(saves.length === 1 && saves[0] === 'Dear', `The connection came back. The letter should be saved once, as “Dear”, and the server got ${list(saves)}.`)
        } finally { restore() }
      },
    },
    {
      name: 'Warns before the page is left with unsaved text',
      async run(tools) {
        const { save } = server()
        tools.render(<Letter save={save} />)
        await type(tools, 'Dear')
        tools.expect(warns(), 'The letter is not saved yet, and the browser would let the page go. Use `useLeaveWarning` while the text is not saved.')
      },
    },
    {
      name: 'Does not warn when everything is saved',
      async run(tools) {
        const { save } = server()
        tools.render(<Letter save={save} />)
        tools.expect(!warns(), 'Nothing has been written yet, and the browser would warn before the page is left.')
        await type(tools, 'Dear')
        await wait(tools, delay * 1.5)
        tools.expect(!warns(), 'The letter is saved, and the browser would still warn before the page is left. Warn only while something is not saved.')
      },
    },
    {
      name: 'Warns until the server has the text',
      async run(tools) {
        const { saves, save, letGo } = server({ hold: true })
        tools.render(<Letter save={save} />)
        await type(tools, 'Dear')
        await wait(tools, delay * 1.5)
        tools.expect(saves.length === 1, `The letter should be on its way to the server, and the server got ${list(saves)}.`)
        tools.expect(warns(), 'The save is still running, and the browser would let the page go. Until the server answers, the text is not safe.')
        letGo()
      },
    },
    {
      name: 'Leaves nothing behind',
      run: (tools) => listeners(async (count) => {
        const { saves, save } = server()
        function Page() {
          const [open, setOpen] = useState(true)
          return <><button onClick={() => setOpen(false)}>Close</button>{open && <Letter save={save} />}</>
        }
        tools.render(<Page />)
        await type(tools, 'Dear')
        await tools.user.click(tools.screen.getByRole('button', { name: 'Close' }))
        await wait(tools, delay * 1.5)
        tools.expect(saves.length === 0, `The letter was closed before the pause, and it was saved after that: ${list(saves)}.`)
        tools.expect(count.added === count.removed, `The letter is gone, and ${count.added - count.removed} of its listeners on window are still there.`)
      }),
    },
  ]
}
