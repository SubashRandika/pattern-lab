import { useEffect, useReducer } from 'react'
import { pretendUpload } from './festival'

type State = 'uploading' | 'failed' | 'checking'
type Event = 'fail' | 'retry' | 'done'
const machine: Record<State, Partial<Record<Event, State>>> = {
  uploading: { fail: 'failed', done: 'checking' },
  failed: { retry: 'uploading' },
  checking: {},
}
const next = (state: State, event: Event) => machine[state][event] ?? state
const upload = pretendUpload()

export function Upload({ film }: { film: string }) {
  const [state, send] = useReducer(next, 'uploading')
  useEffect(() => {
    if (state !== 'uploading') return
    return upload(film, 0, {
      onProgress() {}, onDone: () => send('done'), onFail: () => send('fail'),
    })
  }, [state, film])
  if (next(state, 'retry') === state) return <p>{state}</p>
  return <p>{state} <button onClick={() => send('retry')}>Try again</button></p>
}
