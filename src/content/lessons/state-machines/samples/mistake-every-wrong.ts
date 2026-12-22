import { useEffect } from 'react'
import type { Upload } from './festival'
import type { Submission, SubmissionEvent } from './submission'

export function useUpload(state: Submission, send: (event: SubmissionEvent) => void, upload: Upload) {
  useEffect(() => {
    if (state.name !== 'uploading') return
    return upload(state.film, state.sent, {
      onProgress: (sent) => send({ type: 'progress', sent }),
      onDone: () => send({ type: 'uploaded' }),
      onFail: (error) => send({ type: 'fail', error }),
    })
  }, [state, send, upload])
}
