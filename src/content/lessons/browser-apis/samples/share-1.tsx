import { useState } from 'react'

export function ShareButton({ title, url }: { title: string; url: string }) {
  const [failed, setFailed] = useState(false)

  async function share() {
    try {
      await navigator.share({ title, url })
      setFailed(false)
    } catch {
      setFailed(true)
    }
  }

  return (
    <div>
      <button onClick={share}>Share</button>
      {failed && <p role="alert">Sharing failed</p>}
    </div>
  )
}
