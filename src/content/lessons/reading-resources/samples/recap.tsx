import { use, useState } from 'react'
import { fetchTranscript, type Line, NotFound } from './podcast-data'

// Where the promise is made, “no transcript” becomes null. Other failures stay failures.
export const loadTranscript = (id: number): Promise<Line[] | null> =>
  fetchTranscript(id).catch((error: unknown) => {
    if (error instanceof NotFound) return null
    throw error
  })

export function Transcript({ transcript }: { transcript: Promise<Line[] | null> }) {
  const [open, setOpen] = useState(false)
  if (!open) return <button onClick={() => setOpen(true)}>Show transcript</button>

  const lines = use(transcript) // after an early return: use is not like other hooks
  if (lines === null) return <p>No transcript for this episode.</p>
  return <ol>{lines.map((line) => <li key={line.at}>{line.at} {line.text}</li>)}</ol>
}
