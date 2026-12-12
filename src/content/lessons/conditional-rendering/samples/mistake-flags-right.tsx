import { useState } from 'react'

export function Upload({ send }: { send: () => Promise<void> }) {
  const [status, setStatus] = useState<'idle' | 'sending' | 'failed'>('idle')

  const start = () => {
    setStatus('sending')
    send().then(() => setStatus('idle'), () => setStatus('failed'))
  }

  return <>{status === 'sending' && <p>Sending…</p>}{status === 'failed' && <p role="alert">It did not work.</p>}<button onClick={start}>Send</button></>
}
