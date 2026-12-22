import { useEffect, useReducer } from 'react'
import type { Review, Upload } from './festival'
import { StatusLine } from './status-line'
import { start, submission, type SubmissionEvent } from './submission'

export function SubmitFilm({ upload, review }: { upload: Upload; review: Review }) {
  const [state, send] = useReducer(submission, start)
  const { name } = state
  const film = state.name === 'choosing' ? '' : state.film
  const from = state.name === 'uploading' ? state.from : 0

  useEffect(() => {
    if (name !== 'uploading') return
    return upload(film, from, {
      onProgress: (sent) => send({ type: 'progress', sent }),
      onDone: () => send({ type: 'uploaded' }),
      onFail: (error) => send({ type: 'fail', error }),
    })
  }, [name, film, from, upload])

  useEffect(() => {
    if (name !== 'checking') return
    return review(film, () => send({ type: 'accepted' }))
  }, [name, film, review])

  /** Whether the machine would take this event now. */
  const can = (event: SubmissionEvent) => submission(state, event) !== state
  const button = (event: SubmissionEvent, label: string) =>
    can(event) && <button onClick={() => send(event)}>{label}</button>

  return (
    <section>
      {name === 'choosing' && (
        <label>
          Your film{' '}
          <input type="file" onChange={(e) => {
            const chosen = e.target.files?.[0]
            if (chosen) send({ type: 'choose', film: chosen.name })
          }} />
        </label>
      )}
      <StatusLine state={state} />
      {button({ type: 'pause' }, 'Pause')}
      {button({ type: 'resume' }, 'Resume')}
      {button({ type: 'retry' }, 'Try again')}
      {button({ type: 'cancel' }, 'Cancel')}
    </section>
  )
}
