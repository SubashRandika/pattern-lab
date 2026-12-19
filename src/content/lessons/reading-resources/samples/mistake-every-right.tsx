import { Suspense } from 'react'
import { fetchTranscript, type Line, NotFound } from './podcast-data'
import { Boundary } from './parts'
import { Transcript } from './transcript'

export function loadTranscript(id: number): Promise<Line[] | null> {
  return fetchTranscript(id).catch((error: unknown) => {
    if (error instanceof NotFound) return null
    throw error
  })
}

export function TranscriptSection({ transcript }: { transcript: Promise<Line[] | null> }) {
  return (
    <Boundary fallback={<p role="alert">The transcript could not be loaded. Try again later.</p>}>
      <Suspense fallback={<p role="status">Loading the transcript…</p>}>
        <Transcript transcript={transcript} />
      </Suspense>
    </Boundary>
  )
}
