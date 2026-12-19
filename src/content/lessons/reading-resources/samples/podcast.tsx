import { Suspense, useState } from 'react'
import { type Episode, episodes, type Line, loadTranscript } from './podcast-data'
import { Boundary, Player } from './parts'
import { TextSizeContext, Transcript } from './transcript'

type Opened = { episode: Episode; transcript: Promise<Line[] | null> }

export function Podcast() {
  const [opened, setOpened] = useState<Opened | null>(null)
  const [size, setSize] = useState(16)

  function open(episode: Episode) {
    if (episode.id === opened?.episode.id) return
    setOpened({ episode, transcript: loadTranscript(episode.id) }) // starts loading, and does not wait
  }

  return (
    <TextSizeContext value={size}>
      <nav aria-label="Episodes">
        {episodes.map((e) => <button key={e.id} onClick={() => open(e)}>{e.title}</button>)}
      </nav>
      <button onClick={() => setSize(size === 16 ? 20 : 16)}>{size === 16 ? 'Larger text' : 'Smaller text'}</button>
      {opened && (
        <article key={opened.episode.id}>
          <h2>{opened.episode.title}</h2>
          <Player minutes={opened.episode.minutes} />
          <Boundary fallback={<p role="alert">The transcript could not be loaded. Try again later.</p>}>
            <Suspense fallback={<p role="status">Loading the transcript…</p>}>
              <Transcript transcript={opened.transcript} />
            </Suspense>
          </Boundary>
        </article>
      )}
    </TextSizeContext>
  )
}
