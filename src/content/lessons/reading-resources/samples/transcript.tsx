'use client'

import { createContext, use, useState, useTransition } from 'react'
import type { Line } from './podcast-data'

export const TextSizeContext = createContext(16)

export function Transcript({ transcript }: { transcript: Promise<Line[] | null> }) {
  const [open, setOpen] = useState(false)
  const [isPending, startTransition] = useTransition()
  if (!open) {
    return (
      <button onClick={() => startTransition(() => setOpen(true))}>
        {isPending ? 'Opening the transcript…' : 'Show transcript'}
      </button>
    )
  }

  const lines = use(transcript)
  const size = use(TextSizeContext)
  if (lines === null) return <p>No transcript for this episode.</p>
  return <ol style={{ fontSize: size }}>{lines.map((line) => <li key={line.at}>{line.at} {line.text}</li>)}</ol>
}
