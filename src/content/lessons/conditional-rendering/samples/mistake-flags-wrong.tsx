import { useState } from 'react'

export function Upload({ send }: { send: () => Promise<void> }) {
  const [sending, setSending] = useState(false)
  const [failed, setFailed] = useState(false)

  const start = () => {
    setSending(true)
    send().then(() => setSending(false), () => setFailed(true))
  }

  return <>{sending && <p>Sending…</p>}{failed && <p role="alert">It did not work.</p>}<button onClick={start}>Send</button></>
}
