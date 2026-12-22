import { act, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { useMachine } from '@xstate/react'
import { useState } from 'react'
import { expect, test, vi } from 'vitest'
import { takeRuns } from '@/test/run-log'
import type { Reports, Upload } from './samples/festival'
import { SubmitFilm } from './samples/submit-film'
import { filmMachine } from './samples/with-xstate'
import type { SubmissionEvent } from './samples/submission'
import { scene } from './scene'

vi.mock('react/jsx-dev-runtime', async (original) => (await import('@/test/run-log')).logRuns(original))
vi.mock('react/jsx-runtime', async (original) => (await import('@/test/run-log')).logRuns(original))

const claimed = (id: string) => scene.steps.find((s) => s.id === id)!.runs
const status = () => screen.getByRole('status').textContent
const click = (name: string) => userEvent.click(screen.getByRole('button', { name }))

test('the machine and the page do what each step of the visualization says', async () => {
  const jobs: { from: number; reports: Reports; stopped: boolean }[] = []
  const upload: Upload = (_, from, reports) => {
    const job = { from, reports, stopped: false }
    jobs.push(job)
    return () => { job.stopped = true }
  }
  const last = () => jobs.at(-1)!
  const effects = () => jobs.length
  render(<SubmitFilm upload={upload} review={() => () => {}} />)
  takeRuns()

  // A film is chosen: the state begins, and its effect starts the upload from 0.
  await userEvent.upload(screen.getByLabelText('Your film'), new File(['…'], 'harbour.mp4'))
  expect(takeRuns()).toEqual(claimed('choose'))
  expect(jobs).toHaveLength(1)
  expect(last().from).toBe(0)

  // Reports arrive: only sent changes, and the effect does not run again.
  act(() => last().reports.onProgress(40))
  expect(takeRuns()).toEqual(claimed('progress'))
  expect(status()).toBe('Sending harbour.mp4: 40%')
  expect(effects()).toBe(1)

  // Pause: the state ends, and React stops the upload.
  await click('Pause')
  expect(status()).toBe('Paused at 40%')
  expect(jobs[0]!.stopped).toBe(true)

  // A part on its way: it counts, and the film stays paused. Nothing starts.
  act(() => jobs[0]!.reports.onProgress(50))
  expect(status()).toBe('Paused at 50%')
  expect(effects()).toBe(1)

  // Resume: a new uploading at 50%, and the upload starts from there.
  await click('Resume')
  expect(effects()).toBe(2)
  expect(last().from).toBe(50)

  // The connection is lost: the error and the try, and the upload stops.
  act(() => last().reports.onFail('The connection was lost.'))
  expect(status()).toBe('The connection was lost. Try 1 of 3.')
  expect(last().stopped).toBe(true)

  // Try again: the error is gone with failed.
  await click('Try again')
  expect(status()).toBe('Sending harbour.mp4: 50%')
  expect(screen.queryByText(/lost/)).toBeNull()
  expect(last().from).toBe(50)

  // A refused event: SubmitFilm runs once, and nothing below it, and no effect.
  await click('Cancel')
  const cancelled = last()
  expect(cancelled.stopped).toBe(true)
  takeRuns()
  act(() => cancelled.reports.onProgress(60))
  expect(takeRuns()).toEqual(claimed('refused'))
  expect(status()).toBe('Choose the film you want to send.')
  expect(effects()).toBe(3)
})

test('React runs the page again for every refused event, and nothing below it', async () => {
  const reports: Reports[] = []
  render(<SubmitFilm upload={(_, __, r) => { reports.push(r); return () => {} }} review={() => () => {}} />)
  await userEvent.upload(screen.getByLabelText('Your film'), new File(['…'], 'harbour.mp4'))
  await click('Cancel')
  takeRuns()
  for (let i = 0; i < 3; i++) act(() => reports[0]!.onDone())
  expect(takeRuns()).toEqual(['SubmitFilm', 'SubmitFilm', 'SubmitFilm'])
})

test('with XState, a refused event keeps the same snapshot, and nothing renders', () => {
  let send!: (event: SubmissionEvent) => void
  let seen: unknown[] = []
  function Page() {
    const [machine] = useState(() => filmMachine(() => () => {}, () => () => {}))
    const [snapshot, sendEvent] = useMachine(machine)
    send = sendEvent
    seen.push(snapshot)
    return <p>{JSON.stringify(snapshot.value)}</p>
  }
  render(<Page />)
  takeRuns()
  seen = []
  act(() => send({ type: 'resume' }))
  act(() => send({ type: 'accepted' }))
  expect(takeRuns()).toEqual([])
  expect(seen).toEqual([])
  act(() => send({ type: 'choose', film: 'harbour.mp4' }))
  expect(takeRuns()).toEqual(['Page'])
  expect(screen.getByRole('paragraph').textContent).toBe('{"uploading":"sending"}')
})

test('steps that claim what runs are these', () =>
  expect(scene.steps.filter((s) => s.runs).map((s) => s.id)).toEqual(['choose', 'progress', 'refused']))
