import { useState } from 'react'
import { why } from './share-errors'

/** Hands the article to the share sheet, and copies the link where there is none. */
export function useShare(title: string, url: string) {
  const [message, setMessage] = useState('')
  const [offerCopy, setOfferCopy] = useState(false)

  async function copy() {
    setOfferCopy(false)
    try {
      await navigator.clipboard.writeText(url)
      setMessage('Link copied')
    } catch {
      setMessage('The browser did not let us copy. The address is in the address bar.')
    }
  }

  async function share() {
    setMessage('')
    if (!('share' in navigator)) return copy()
    try {
      await navigator.share({ title, url })
    } catch (error) {
      if (why(error) !== 'cancelled') setOfferCopy(true)
    }
  }

  return { share, copy, message, offerCopy }
}

export function ShareButton({ title, url }: { title: string; url: string }) {
  const { share, copy, message, offerCopy } = useShare(title, url)
  return (
    <div>
      <button onClick={share}>Share</button>
      {offerCopy && <button onClick={copy}>Copy the link instead</button>}
      <p role="status">{message}</p>
    </div>
  )
}
