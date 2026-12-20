import { Suspense, use, useState } from 'react'
import type { Episode, Line } from './podcast-data'
import { Boundary, Player } from './parts'

function Transcript({ transcript }: { transcript: Promise<Line[]> }) {
  const lines = use(transcript)
  const [open, setOpen] = useState(false)
  if (!open) return <button onClick={() => setOpen(true)}>Show transcript</button>
  return <ol>{lines.map((line) => <li key={line.at}>{line.at} {line.text}</li>)}</ol>
}

export function EpisodePage({ episode, transcript }: { episode: Episode; transcript: Promise<Line[]> }) {
  return (
    <Boundary fallback={<p role="alert">Something went wrong.</p>}>
      <h2>{episode.title}</h2>
      <Player minutes={episode.minutes} />
      <Suspense fallback={<p role="status">Loading the transcript…</p>}>
        <Transcript transcript={transcript} />
      </Suspense>
    </Boundary>
  )
}
