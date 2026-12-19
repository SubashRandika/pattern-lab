import { useState } from 'react'
import { withRetries } from './retry'
import { unlockBike } from './unlock'

export function UnlockButton({ code }: { code: string }) {
  const [message, setMessage] = useState('')

  async function unlock() {
    setMessage(await withRetries(() => unlockBike(code)))
  }

  return <><button onClick={unlock}>Unlock a bike</button><p role="status">{message}</p></>
}
