import { useState } from 'react'

export function Pay({ pay }: { pay: () => Promise<void> }) {
  const [paying, setPaying] = useState(false)
  return (
    <form onSubmit={(event) => {
      event.preventDefault()
      if (paying) return
      setPaying(true)
      void pay().finally(() => setPaying(false))
    }}>
      <button>{paying ? 'Paying…' : 'Pay 20 euros'}</button>
    </form>
  )
}
