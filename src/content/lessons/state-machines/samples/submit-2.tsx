import { useRef, useState } from 'react'
import type { Review, Upload } from './festival'

type Status = 'choosing' | 'uploading' | 'paused' | 'failed' | 'checking' | 'accepted'

export function SubmitFilm({ upload, review }: { upload: Upload; review: Review }) {
  const [status, setShown] = useState<Status>('choosing')
  const now = useRef<Status>('choosing')
  const setStatus = (next: Status) => { now.current = next; setShown(next) }
  const [film, setFilm] = useState('')
  const [sent, setSent] = useState(0)
  const [error, setError] = useState('')
  const stop = useRef(() => {})

  function begin(name: string, from: number) {
    setStatus('uploading')
    stop.current = upload(name, from, {
      onProgress: (part) => { if (now.current === 'uploading' || now.current === 'paused') setSent(part) },
      onDone: () => {
        if (now.current !== 'uploading') return
        setStatus('checking')
        review(name, () => { if (now.current === 'checking') setStatus('accepted') })
      },
      onFail: (message) => { if (now.current === 'uploading') { setError(message); setStatus('failed') } },
    })
  }
  function pause() { if (now.current === 'uploading') { stop.current(); setStatus('paused') } }
  function resume() { if (now.current === 'paused') begin(film, sent) }
  function retry() { if (now.current === 'failed') begin(film, sent) }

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
      {status === 'uploading' && <button onClick={pause}>Pause</button>}
      {status === 'paused' && <button onClick={resume}>Resume</button>}
      {status === 'failed' && <button onClick={retry}>Try again</button>}
    </section>
  )
}
