import { Suspense, useState } from 'react'
import type { Line } from './podcast-data'

async function TranscriptText({ transcript, size }: { transcript: Promise<Line[]>; size: number }) {
  const lines = await transcript
  return <ol style={{ fontSize: size }}>{lines.map((line) => <li key={line.at}>{line.at} {line.text}</li>)}</ol>
}

export function Transcript({ transcript }: { transcript: Promise<Line[]> }) {
  const [size, setSize] = useState(16)
  return (
    <section>
      <button onClick={() => setSize(size + 2)}>Larger text</button>
      <Suspense fallback={<p role="status">Loading the transcript…</p>}>
        <TranscriptText transcript={transcript} size={size} />
      </Suspense>
    </section>
  )
}
