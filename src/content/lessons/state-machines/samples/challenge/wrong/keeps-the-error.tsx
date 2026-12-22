import { useEffect, useReducer, useState } from 'react'

/** What an upload tells the page. */
export type Reports = { onProgress: (sent: number) => void; onDone: () => void; onFail: (error: string) => void }
/** Sends a film from `from` per cent, and returns a function that stops it. */
export type Upload = (film: string, from: number, reports: Reports) => () => void
/** The festival checks a film, and returns a function that stops the check. */
export type Review = (film: string, onAccepted: () => void) => () => void

type State =
  | { name: 'choosing' }
  | { name: 'uploading'; film: string; sent: number; from: number; tries: number }
  | { name: 'paused'; film: string; sent: number; tries: number }
  | { name: 'failed'; film: string; sent: number; tries: number }
  | { name: 'checking'; film: string }
  | { name: 'accepted'; film: string }

type Event =
  | { type: 'choose'; film: string } | { type: 'progress'; sent: number }
  | { type: 'pause' } | { type: 'resume' } | { type: 'cancel' }
  | { type: 'fail'; error: string } | { type: 'retry' }
  | { type: 'uploaded' } | { type: 'accepted' }

const start: State = { name: 'choosing' }

function submission(state: State, event: Event): State {
  switch (state.name) {
    case 'choosing':
      if (event.type === 'choose') return { name: 'uploading', film: event.film, sent: 0, from: 0, tries: 1 }
      return state
    case 'uploading': {
      const { film, sent, tries } = state
      if (event.type === 'progress') return { ...state, sent: event.sent }
      if (event.type === 'pause') return { name: 'paused', film, sent, tries }
      if (event.type === 'fail') return { name: 'failed', film, sent, tries }
      if (event.type === 'uploaded') return { name: 'checking', film }
      if (event.type === 'cancel') return start
      return state
    }
    case 'paused': {
      const { film, sent, tries } = state
      if (event.type === 'progress') return { ...state, sent: event.sent }
      if (event.type === 'resume') return { name: 'uploading', film, sent, from: sent, tries }
      if (event.type === 'cancel') return start
      return state
    }
    case 'failed': {
      const { film, sent, tries } = state
      if (event.type === 'retry' && tries < 3) return { name: 'uploading', film, sent, from: sent, tries: tries + 1 }
      if (event.type === 'cancel') return start
      return state
    }
    case 'checking':
      if (event.type === 'accepted') return { name: 'accepted', film: state.film }
      return state
    case 'accepted':
      return state
  }
}

function describe(state: State, error: string): string {
  switch (state.name) {
    case 'choosing': return 'Choose the film you want to send.'
    case 'uploading': return `Sending ${state.film}: ${state.sent}%`
    case 'paused': return `Paused at ${state.sent}%`
    case 'failed': return `${error} Try ${state.tries} of 3.`
    case 'checking': return 'The festival is checking your film.'
    case 'accepted': return `${state.film} is in the festival.`
  }
}

export function SubmitFilm({ upload, review }: { upload: Upload; review: Review }) {
  const [state, send] = useReducer(submission, start)
  const [error, setError] = useState('')
  const { name } = state
  const film = state.name === 'choosing' ? '' : state.film
  const from = state.name === 'uploading' ? state.from : 0

  useEffect(() => {
    if (name !== 'uploading') return
    return upload(film, from, {
      onProgress: (sent) => send({ type: 'progress', sent }),
      onDone: () => send({ type: 'uploaded' }),
      onFail: (message) => {
        setError(message)
        send({ type: 'fail', error: message })
      },
    })
  }, [name, film, from, upload])

  useEffect(() => {
    if (name !== 'checking') return
    return review(film, () => send({ type: 'accepted' }))
  }, [name, film, review])

  const button = (event: Event, label: string) =>
    submission(state, event) !== state && <button onClick={() => send(event)}>{label}</button>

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
      <p role="status">{describe(state, error)}</p>
      {error && <p>{error}</p>}
      {button({ type: 'pause' }, 'Pause')}
      {button({ type: 'resume' }, 'Resume')}
      {button({ type: 'retry' }, 'Try again')}
      {button({ type: 'cancel' }, 'Cancel')}
    </section>
  )
}
