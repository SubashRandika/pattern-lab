import { Suspense, useState } from 'react'
import { type Episode, episodes, type Line, loadTranscript } from './podcast-data'
import { Transcript } from './transcript'

type Opened = { episode: Episode; transcript: Promise<Line[] | null> }

export function Podcast() {
  const [opened, setOpened] = useState<Opened | null>(null)

  function open(episode: Episode) {
    setOpened({ episode, transcript: loadTranscript(episode.id) })
  }

  return (
    <>
      <nav aria-label="Episodes">
        {episodes.map((e) => <button key={e.id} onClick={() => open(e)}>{e.title}</button>)}
      </nav>
      {opened && (
        <article key={opened.episode.id}>
          <h2>{opened.episode.title}</h2>
          <Suspense fallback={<p role="status">Loading the transcript…</p>}>
            <Transcript transcript={opened.transcript} />
          </Suspense>
        </article>
      )}
    </>
  )
}
