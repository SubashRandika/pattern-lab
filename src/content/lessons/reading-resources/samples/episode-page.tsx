import { Suspense } from 'react'
import { getEpisode, loadTranscript } from './podcast-data'
import { Transcript } from './transcript'

// app/episodes/[id]/page.tsx: a Server Component. It starts loading the transcript, and does not wait for it.
export default async function EpisodePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const episode = await getEpisode(Number(id))
  const transcript = loadTranscript(episode.id)
  return (
    <article>
      <h1>{episode.title}</h1>
      <Suspense fallback={<p role="status">Loading the transcript…</p>}>
        <Transcript transcript={transcript} />
      </Suspense>
    </article>
  )
}
