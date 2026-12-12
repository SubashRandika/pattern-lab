import { useState } from 'react'
import type { Check } from '@/content/challenge'
import type * as Parts from './solution/use-online'

/** Makes the browser say whether it is online, as it does itself: first the value, then the event. */
function connection(online: boolean, tell = true) {
  Object.defineProperty(navigator, 'onLine', { configurable: true, get: () => online })
  if (tell) window.dispatchEvent(new Event(online ? 'online' : 'offline'))
}
/** Gives the browser its own answer back, so that no check starts where another one stopped. */
const restore = () => { connection(true); Reflect.deleteProperty(navigator, 'onLine') }

/** Counts the listeners for the connection that are added and removed while `run` is busy. */
async function listeners(run: (count: { added: number; removed: number }) => Promise<void>) {
  const { addEventListener, removeEventListener } = window
  const count = { added: 0, removed: 0 }
  const about = (type: unknown) => type === 'online' || type === 'offline'
  window.addEventListener = (...args: unknown[]) => { if (about(args[0])) count.added++; Reflect.apply(addEventListener, window, args) }
  window.removeEventListener = (...args: unknown[]) => { if (about(args[0])) count.removed++; Reflect.apply(removeEventListener, window, args) }
  try { await run(count) } finally { Object.assign(window, { addEventListener, removeEventListener }) }
}

export default function checks({ useOnline }: typeof Parts): Check[] {
  const Status = ({ name = 'Status' }: { name?: string }) => <p>{name}: {useOnline() ? 'online' : 'offline'}</p>

  return [
    {
      name: 'Says online when the browser is online',
      run({ render, shown, expect }) {
        connection(true, false)
        try {
          render(<Status />)
          expect(shown('Status: online'), 'The hook should return true while the browser is online.')
        } finally { restore() }
      },
    },
    {
      name: 'Says offline when it starts without a connection',
      run({ render, shown, expect }) {
        connection(false, false)
        try {
          render(<Status />)
          expect(shown('Status: offline'), 'The page opened without a connection, but the hook says online. Ask navigator.onLine for the first value.')
        } finally { restore() }
      },
    },
    {
      name: 'Notices when the connection is lost',
      async run({ render, settle, shown, expect }) {
        connection(true, false)
        try {
          render(<Status />)
          await settle()
          connection(false)
          await settle()
          expect(shown('Status: offline'), 'The browser sent “offline”, but the component still shows online.')
        } finally { restore() }
      },
    },
    {
      name: 'Notices when the connection comes back',
      async run({ render, settle, shown, expect }) {
        connection(true, false)
        try {
          render(<Status />)
          await settle()
          connection(false)
          await settle()
          const lost = shown('Status: offline')
          connection(true)
          await settle()
          expect(lost && shown('Status: online'), 'After “offline” and then “online”, the component should show online again.')
        } finally { restore() }
      },
    },
    {
      name: 'Works in two components at once',
      async run({ render, settle, shown, expect }) {
        connection(true, false)
        try {
          render(<><Status name="Bar" /><Status name="Button" /></>)
          await settle()
          connection(false)
          await settle()
          expect(shown('Bar: offline') && shown('Button: offline'), 'Both components should notice that the connection is lost.')
        } finally { restore() }
      },
    },
    {
      name: 'Stops listening when the component goes away',
      run: ({ render, screen, user, settle, expect }) => listeners(async (count) => {
        function Page() {
          const [open, setOpen] = useState(true)
          return <><button onClick={() => setOpen(false)}>Close</button>{open && <Status />}</>
        }
        render(<Page />)
        await settle()
        expect(count.added > 0, 'The hook should listen for “online” and “offline” on window.')
        await user.click(screen.getByRole('button', { name: 'Close' }))
        await settle()
        expect(count.added === count.removed, 'The component is gone, but it still listens. Remove each listener in the function that the effect returns.')
      }),
    },
    {
      name: 'Does not start again at every render',
      run: ({ render, screen, user, settle, expect }) => listeners(async (count) => {
        function Page() {
          const [clicks, setClicks] = useState(0)
          return <><button onClick={() => setClicks(clicks + 1)}>Again</button><Status name={`Page ${clicks}`} /></>
        }
        render(<Page />)
        await settle()
        const before = count.added
        expect(before > 0, 'The hook should listen for “online” and “offline” on window.')
        await user.click(screen.getByRole('button', { name: 'Again' }))
        await settle()
        expect(count.added === before, 'The component rendered again, and the hook added its listeners again. What does the effect depend on?')
      }),
    },
  ]
}
