import { useEffect, useState } from 'react'

type Log = (what: string) => void

function Note({ log }: { log: Log }) {
  const [text, setText] = useState('')
  useEffect(() => {
    log('appeared')
    return () => log('left')
  }, [log])
  return <input aria-label="Note" value={text} onChange={(event) => setText(event.target.value)} />
}

export function Page({ log }: { log: Log }) {
  const [open, setOpen] = useState(true)
  return <><button onClick={() => setOpen(!open)}>{open ? 'Close' : 'Open'}</button>{open && <Note log={log} />}</>
}
