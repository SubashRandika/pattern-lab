import { Suspense, use, useState } from 'react'
import type { Line } from './podcast-data'

function Transcript({ transcript }: { transcript: Promise<Line[]> }) {
  const [open, setOpen] = useState(false)
  if (!open) return <button onClick={() => setOpen(true)}>Show transcript</button>

  let lines: Line[]
  try {
    lines = use(transcript)
  } catch {
    return <p>No transcript for this episode.</p>
  }
  return <ol>{lines.map((line) => <li key={line.at}>{line.at} {line.text}</li>)}</ol>
}

export function TranscriptSection({ transcript }: { transcript: Promise<Line[]> }) {
  return (
    <Suspense fallback={<p role="status">Loading the transcript…</p>}>
      <Transcript transcript={transcript} />
    </Suspense>
  )
}
