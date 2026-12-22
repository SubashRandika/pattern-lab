import { useReducer, useRef } from 'react'
import type { Upload } from './festival'
import { start, submission } from './submission'

export function SubmitFilm({ upload, film }: { upload: Upload; film: string }) {
  const [state, send] = useReducer(submission, start)
  const stop = useRef(() => {})

  function choose() {
    send({ type: 'choose', film })
    stop.current = upload(film, 0, {
      onProgress: (sent) => send({ type: 'progress', sent }),
      onDone: () => send({ type: 'uploaded' }),
      onFail: (error) => send({ type: 'fail', error }),
    })
  }
  function pause() {
    stop.current()
    send({ type: 'pause' })
  }

  return state.name === 'choosing'
    ? <button onClick={choose}>Send {film}</button>
    : <button onClick={pause}>Pause</button>
}
