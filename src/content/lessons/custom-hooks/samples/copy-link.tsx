import { useState } from 'react'

export function CopyButton() {
  const [copied, setCopied] = useState(false)

  const copy = () => {
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return <button onClick={copy}>{copied ? 'Copied' : 'Copy link'}</button>
}
