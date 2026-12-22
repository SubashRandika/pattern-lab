import { useEffect, useReducer } from 'react'
import type { Upload } from './festival'
import { start, submission } from './submission'

export function SubmitFilm({ upload, film }: { upload: Upload; film: string }) {
  const [state, send] = useReducer(submission, start)
  const { name } = state
  const from = state.name === 'uploading' ? state.from : 0

  useEffect(() => {
    if (name !== 'uploading') return
    return upload(film, from, {
      onProgress: (sent) => send({ type: 'progress', sent }),
      onDone: () => send({ type: 'uploaded' }),
      onFail: (error) => send({ type: 'fail', error }),
    })
  }, [name, film, from, upload])

  return name === 'choosing'
    ? <button onClick={() => send({ type: 'choose', film })}>Send {film}</button>
    : <button onClick={() => send({ type: 'pause' })}>Pause</button>
}
