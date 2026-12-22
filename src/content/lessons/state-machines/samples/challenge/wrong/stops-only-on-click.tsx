import { useReducer, useRef } from 'react'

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
  | { name: 'failed'; film: string; sent: number; tries: number; error: string }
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
      if (event.type === 'fail') return { name: 'failed', film, sent, tries, error: event.error }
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

function describe(state: State): string {
  switch (state.name) {
    case 'choosing': return 'Choose the film you want to send.'
    case 'uploading': return `Sending ${state.film}: ${state.sent}%`
    case 'paused': return `Paused at ${state.sent}%`
    case 'failed': return `${state.error} Try ${state.tries} of 3.`
    case 'checking': return 'The festival is checking your film.'
    case 'accepted': return `${state.film} is in the festival.`
  }
}

export function SubmitFilm({ upload, review }: { upload: Upload; review: Review }) {
  const [state, send] = useReducer(submission, start)
  const stop = useRef(() => {})

  /** The work starts in the click that changes the state. */
  function begin(film: string, from: number) {
    stop.current = upload(film, from, {
      onProgress: (sent) => send({ type: 'progress', sent }),
      onDone: () => {
        send({ type: 'uploaded' })
        stop.current = review(film, () => send({ type: 'accepted' }))
      },
      onFail: (error) => send({ type: 'fail', error }),
    })
  }

  const can = (event: Event) => submission(state, event) !== state
  const button = (event: Event, label: string, work: () => void) =>
    can(event) && <button onClick={() => { send(event); work() }}>{label}</button>
  const film = state.name === 'choosing' ? '' : state.film
  const sent = 'sent' in state ? state.sent : 0

  return (
    <section>
      {state.name === 'choosing' && (
        <label>
          Your film{' '}
          <input type="file" onChange={(e) => {
            const chosen = e.target.files?.[0]
            if (!chosen) return
            send({ type: 'choose', film: chosen.name })
            begin(chosen.name, 0)
          }} />
        </label>
      )}
      <p role="status">{describe(state)}</p>
      {button({ type: 'pause' }, 'Pause', () => stop.current())}
      {button({ type: 'resume' }, 'Resume', () => begin(film, sent))}
      {button({ type: 'retry' }, 'Try again', () => begin(film, sent))}
      {button({ type: 'cancel' }, 'Cancel', () => stop.current())}
    </section>
  )
}
