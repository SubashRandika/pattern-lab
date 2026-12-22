import { useMachine } from '@xstate/react'
import { useState } from 'react'
import { assign, fromCallback, setup } from 'xstate'
import type { Review, Upload } from './festival'
import type { SubmissionEvent } from './submission'

export function filmMachine(upload: Upload, review: Review) {
  return setup({
    types: { context: {} as { film: string; sent: number; tries: number; error: string }, events: {} as SubmissionEvent },
    actors: {
      upload: fromCallback<SubmissionEvent, { film: string; from: number }>(({ input, sendBack }) =>
        upload(input.film, input.from, {
          onProgress: (sent) => sendBack({ type: 'progress', sent }),
          onDone: () => sendBack({ type: 'uploaded' }),
          onFail: (error) => sendBack({ type: 'fail', error }),
        })),
      review: fromCallback<SubmissionEvent, string>(({ input, sendBack }) => review(input, () => sendBack({ type: 'accepted' }))),
    },
    guards: { triesLeft: ({ context }) => context.tries < 3 },
  }).createMachine({
    initial: 'choosing',
    context: { film: '', sent: 0, tries: 0, error: '' },
    states: {
      choosing: { on: { choose: { target: 'uploading', actions: assign(({ event }) => ({ film: event.film, sent: 0, tries: 1 })) } } },
      uploading: {
        initial: 'sending',
        on: { progress: { actions: assign({ sent: ({ event }) => event.sent }) }, cancel: 'choosing' },
        states: {
          sending: {
            invoke: { src: 'upload', input: ({ context }) => ({ film: context.film, from: context.sent }) },
            on: { pause: 'paused', fail: { target: '#failed', actions: assign({ error: ({ event }) => event.error }) }, uploaded: '#checking' },
          },
          paused: { on: { resume: 'sending' } },
        },
      },
      failed: {
        id: 'failed',
        on: { retry: { target: 'uploading', guard: 'triesLeft', actions: assign({ tries: ({ context }) => context.tries + 1 }) }, cancel: 'choosing' },
      },
      checking: { id: 'checking', invoke: { src: 'review', input: ({ context }) => context.film }, on: { accepted: 'accepted' } },
      accepted: { type: 'final' },
    },
  })
}

export function SubmitFilm({ upload, review }: { upload: Upload; review: Review }) {
  const [machine] = useState(() => filmMachine(upload, review))
  const [snapshot, send] = useMachine(machine)
  const { film, sent, tries, error } = snapshot.context
  const button = (event: SubmissionEvent, label: string) =>
    snapshot.can(event) && <button onClick={() => send(event)}>{label}</button>

  return (
    <section>
      {snapshot.matches('choosing') && (
        <label>
          Your film{' '}
          <input type="file" onChange={(e) => {
            const chosen = e.target.files?.[0]
            if (chosen) send({ type: 'choose', film: chosen.name })
          }} />
        </label>
      )}
      <p role="status">
        {snapshot.matches({ uploading: 'sending' }) && `Sending ${film}: ${sent}%`}
        {snapshot.matches({ uploading: 'paused' }) && `Paused at ${sent}%`}
        {snapshot.matches('failed') && `${error} Try ${tries} of 3.`}
        {snapshot.matches('checking') && 'The festival is checking your film.'}
        {snapshot.matches('accepted') && `${film} is in the festival.`}
      </p>
      {button({ type: 'pause' }, 'Pause')}
      {button({ type: 'resume' }, 'Resume')}
      {button({ type: 'retry' }, 'Try again')}
      {button({ type: 'cancel' }, 'Cancel')}
    </section>
  )
}
