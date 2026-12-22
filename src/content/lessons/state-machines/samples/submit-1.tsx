import { useRef, useState } from 'react'
import type { Review, Upload } from './festival'

type Status = 'choosing' | 'uploading' | 'paused' | 'failed' | 'checking' | 'accepted'

export function SubmitFilm({ upload, review }: { upload: Upload; review: Review }) {
  const [status, setStatus] = useState<Status>('choosing')
  const [film, setFilm] = useState('')
  const [sent, setSent] = useState(0)
  const [error, setError] = useState('')
  const stop = useRef(() => {})

  function begin(name: string, from: number) {
    setStatus('uploading')
    stop.current = upload(name, from, {
      onProgress: (part) => { setSent(part); setStatus('uploading') },
      onDone: () => { setStatus('checking'); review(name, () => setStatus('accepted')) },
      onFail: (message) => { setError(message); setStatus('failed') },
    })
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
      <p role="status">{status}: {sent}%</p>
      {error && <p>{error}</p>}
      {status === 'uploading' && <button onClick={() => { stop.current(); setStatus('paused') }}>Pause</button>}
      {status === 'paused' && <button onClick={() => begin(film, sent)}>Resume</button>}
      {error && <button onClick={() => begin(film, sent)}>Try again</button>}
    </section>
  )
}
