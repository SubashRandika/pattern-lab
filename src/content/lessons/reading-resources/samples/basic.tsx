import { Suspense, use, useState } from 'react'
import type { Line } from './podcast-data'

function Transcript({ transcript }: { transcript: Promise<Line[]> }) {
  const [open, setOpen] = useState(false)
  if (!open) return <button onClick={() => setOpen(true)}>Show transcript</button>

  const lines = use(transcript)
  return <ol>{lines.map((line) => <li key={line.at}>{line.at} {line.text}</li>)}</ol>
}

export function EpisodePage({ title, transcript }: { title: string; transcript: Promise<Line[]> }) {
  return (
    <article>
      <h2>{title}</h2>
      <Suspense fallback={<p role="status">Loading the transcript…</p>}>
        <Transcript transcript={transcript} />
      </Suspense>
    </article>
  )
}
