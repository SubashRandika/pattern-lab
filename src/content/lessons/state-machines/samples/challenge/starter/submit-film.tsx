import { useRef, useState } from 'react'

/** What an upload tells the page. */
export type Reports = { onProgress: (sent: number) => void; onDone: () => void; onFail: (error: string) => void }
/** Sends a film from `from` per cent, and returns a function that stops it. */
export type Upload = (film: string, from: number, reports: Reports) => () => void
/** The festival checks a film, and returns a function that stops the check. */
export type Review = (film: string, onAccepted: () => void) => () => void

type Status = 'choosing' | 'uploading' | 'paused' | 'failed' | 'checking' | 'accepted'

export function SubmitFilm({ upload, review }: { upload: Upload; review: Review }) {
  const [status, setStatus] = useState<Status>('choosing')
  const [film, setFilm] = useState('')
  const [sent, setSent] = useState(0)
  const [error, setError] = useState('')
  const [tries, setTries] = useState(0)
  const stop = useRef(() => {})

  function begin(name: string, from: number) {
    setStatus('uploading')
    setTries((t) => t + 1)
    stop.current = upload(name, from, {
      onProgress: (part) => { setSent(part); setStatus('uploading') },
      onDone: () => { setStatus('checking'); review(name, () => setStatus('accepted')) },
      onFail: (message) => { setError(message); setStatus('failed') },
    })
  }

  const words: Record<Status, string> = {
    choosing: 'Choose the film you want to send.',
    uploading: `Sending ${film}: ${sent}%`,
    paused: `Paused at ${sent}%`,
    failed: `${error} Try ${tries} of 3.`,
    checking: 'The festival is checking your film.',
    accepted: `${film} is in the festival.`,
  }

  return (
    <section>
      {status === 'choosing' && (
        <label>
          Your film{' '}
          <input type="file" onChange={(e) => {
            const chosen = e.target.files?.[0]
            if (chosen) { setFilm(chosen.name); begin(chosen.name, 0) }
          }} />
        </label>
      )}
      <p role="status">{words[status]}</p>
      {error && status !== 'failed' && <p>{error}</p>}
      {status === 'uploading' && <button onClick={() => { stop.current(); setStatus('paused') }}>Pause</button>}
      {status === 'paused' && <button onClick={() => begin(film, sent)}>Resume</button>}
      {error && <button onClick={() => begin(film, sent)}>Try again</button>}
      {status !== 'choosing' && <button onClick={() => { stop.current(); setStatus('choosing'); setSent(0) }}>Cancel</button>}
    </section>
  )
}
