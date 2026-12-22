import { useEffect } from 'react'
import type { Upload } from './festival'
import type { Submission, SubmissionEvent } from './submission'

export function useUpload(state: Submission, send: (event: SubmissionEvent) => void, upload: Upload) {
  const { name } = state
  const film = state.name === 'uploading' ? state.film : ''
  const from = state.name === 'uploading' ? state.from : 0

  useEffect(() => {
    if (name !== 'uploading') return
    return upload(film, from, {
      onProgress: (sent) => send({ type: 'progress', sent }),
      onDone: () => send({ type: 'uploaded' }),
      onFail: (error) => send({ type: 'fail', error }),
    })
  }, [name, film, from, send, upload])
}
