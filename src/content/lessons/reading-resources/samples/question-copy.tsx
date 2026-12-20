import { use, useState } from 'react'
import type { Line } from './podcast-data'

export function CopyButton({ transcript }: { transcript: Promise<Line[]> }) {
  const [copied, setCopied] = useState(false)
  function copy() {
    const lines = use(transcript)
    navigator.clipboard.writeText(lines.map((line) => line.text).join('\n'))
    setCopied(true)
  }
  return <button onClick={copy}>{copied ? 'Copied' : 'Copy the transcript'}</button>
}
