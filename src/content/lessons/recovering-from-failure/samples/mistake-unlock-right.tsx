import { useState } from 'react'
import { withRetries } from './retry'
import { unlockBike } from './unlock'

export function UnlockButton({ code }: { code: string }) {
  const [message, setMessage] = useState('')

  async function unlock() {
    const requestId = crypto.randomUUID() // the same for every try, so the server unlocks one bike
    setMessage(await withRetries(() => unlockBike(code, requestId)))
  }

  return <><button onClick={unlock}>Unlock a bike</button><p role="status">{message}</p></>
}
