import { useState } from 'react'
import { type Episode, episodes, type Line, loadTranscript } from './podcast-data'

function Transcript({ lines }: { lines: Line[] | null }) {
  const [open, setOpen] = useState(false)
  if (!open) return <button onClick={() => setOpen(true)}>Show transcript</button>
  if (lines === null) return <p>No transcript for this episode.</p>
  return <ol>{lines.map((line) => <li key={line.at}>{line.at} {line.text}</li>)}</ol>
}

type Opened = { episode: Episode; lines: Line[] | null }

export function Podcast() {
  const [opened, setOpened] = useState<Opened | null>(null)

  async function open(episode: Episode) {
    const lines = await loadTranscript(episode.id)
    setOpened({ episode, lines })
  }

  return (
    <>
      <nav aria-label="Episodes">
        {episodes.map((e) => <button key={e.id} onClick={() => open(e)}>{e.title}</button>)}
      </nav>
      {opened && (
        <article key={opened.episode.id}>
          <h2>{opened.episode.title}</h2>
          <Transcript lines={opened.lines} />
        </article>
      )}
    </>
  )
}
