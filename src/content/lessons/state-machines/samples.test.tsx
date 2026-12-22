import { act, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { readFileSync } from 'node:fs'
import { StrictMode, useReducer, type ComponentType } from 'react'
import { afterEach, describe, expect, test, vi } from 'vitest'
import { FestivalPage } from './samples/app'
import { pretendReview, pretendUpload, wifi, type Reports, type Review, type Upload } from './samples/festival'
import * as firstWrong from './samples/mistake-first-wrong'
import * as firstRight from './samples/mistake-first-right'
import { SubmitFilm as ClickWrong } from './samples/mistake-click-wrong'
import { SubmitFilm as ClickRight } from './samples/mistake-click-right'
import { useUpload as everyWrong } from './samples/mistake-every-wrong'
import { useUpload as everyRight } from './samples/mistake-every-right'
import { FestivalTabs as TabsWrong } from './samples/mistake-tabs-wrong'
import { FestivalTabs as TabsRight } from './samples/mistake-tabs-right'
import { whilePaused } from './samples/question-bug'
import { Upload as RecapUpload } from './samples/recap'
import { SubmitFilm as OneStatus } from './samples/submit-1'
import { SubmitFilm as AskEverywhere } from './samples/submit-2'
import { SubmitFilm } from './samples/submit-film'
import { start, submission, type Submission, type SubmissionEvent } from './samples/submission'
import { next } from './samples/table'
import { SubmitFilm as WithXState } from './samples/with-xstate'

afterEach(() => {
  vi.useRealTimers()
  wifi.bad = false
})

/** An upload that the test drives by hand. Each start is a job, with the reports it was given. */
function fakeUpload() {
  const jobs: { film: string; from: number; reports: Reports; stopped: boolean }[] = []
  const upload: Upload = (film, from, reports) => {
    const job = { film, from, reports, stopped: false }
    jobs.push(job)
    return () => { job.stopped = true }
  }
  const last = () => jobs.at(-1)!
  return { jobs, upload, last, report: (sent: number) => act(() => last().reports.onProgress(sent)) }
}
function fakeReview() {
  const asked: { film: string; accept: () => void; stopped: boolean }[] = []
  const review: Review = (film, onAccepted) => {
    const job = { film, accept: onAccepted, stopped: false }
    asked.push(job)
    return () => { job.stopped = true }
  }
  return { asked, review }
}

const status = () => screen.getByRole('status').textContent
const button = (name: string) => screen.queryByRole('button', { name })
const film = new File(['…'], 'harbour.mp4', { type: 'video/mp4' })

async function choose(Page: ComponentType<{ upload: Upload; review: Review }>, strict = false) {
  const user = userEvent.setup()
  const uploads = fakeUpload()
  const reviews = fakeReview()
  const page = <Page upload={uploads.upload} review={reviews.review} />
  const view = render(strict ? <StrictMode>{page}</StrictMode> : page)
  await user.upload(screen.getByLabelText('Your film'), film)
  return { user, ...uploads, ...reviews, view }
}

describe('the problem', () => {
  test('one status: a report on its way after Pause makes the page say uploading, and nothing is sent', async () => {
    const { user, jobs, report, last } = await choose(OneStatus)
    report(10)
    await user.click(button('Pause')!)
    expect(last().stopped).toBe(true)
    expect(status()).toBe('paused: 10%')
    report(20)
    expect(status()).toBe('uploading: 20%')
    expect(button('Resume')).toBeNull()
    expect(button('Pause')).not.toBeNull()
    expect(jobs).toHaveLength(1)
  })

  test('one status: the error stays, and Try again starts a second upload while the film is checked', async () => {
    const { user, jobs, last, asked } = await choose(OneStatus)
    act(() => last().reports.onFail('The connection was lost.'))
    await user.click(button('Try again')!)
    act(() => last().reports.onProgress(30))
    expect(screen.getByText('The connection was lost.')).toBeInTheDocument()
    act(() => last().reports.onDone())
    expect(status()).toBe('checking: 30%')
    expect(asked).toHaveLength(1)
    await user.click(button('Try again')!)
    expect(jobs).toHaveLength(3)
    expect(status()).toBe('uploading: 30%')
  })

  test('a check in every handler: the late report is kept out, in seven places, and the old error still shows', async () => {
    const { user, report, last } = await choose(AskEverywhere)
    report(10)
    await user.click(button('Pause')!)
    report(20)
    expect(status()).toBe('paused: 20%')
    expect(button('Resume')).not.toBeNull()
    await user.click(button('Resume')!)
    act(() => last().reports.onFail('The connection was lost.'))
    await user.click(button('Try again')!)
    expect(status()).toBe('uploading: 20%')
    expect(screen.getByText('The connection was lost.')).toBeInTheDocument()
    const code = readFileSync('src/content/lessons/state-machines/samples/submit-2.tsx', 'utf8')
    expect(code.match(/if \(now\.current/g)).toHaveLength(7)
  })
})

describe('the machine', () => {
  test('a table: each state takes its events, and every other event is refused', () => {
    expect(next('choosing', 'choose')).toBe('uploading')
    expect(next('uploading', 'pause')).toBe('paused')
    expect(next('paused', 'resume')).toBe('uploading')
    expect(next('failed', 'retry')).toBe('uploading')
    expect(next('checking', 'accepted')).toBe('accepted')
    expect(next('paused', 'uploaded')).toBe('paused')
    expect(next('checking', 'cancel')).toBe('checking')
    expect(next('accepted', 'cancel')).toBe('accepted')
  })

  const examples: Submission[] = [
    start,
    { name: 'uploading', film: 'a.mp4', sent: 40, from: 0, tries: 1 },
    { name: 'paused', film: 'a.mp4', sent: 40, tries: 1 },
    { name: 'failed', film: 'a.mp4', sent: 40, tries: 1, error: 'Lost.' },
    { name: 'checking', film: 'a.mp4' },
    { name: 'accepted', film: 'a.mp4' },
  ]
  const events: SubmissionEvent[] = [
    { type: 'choose', film: 'b.mp4' }, { type: 'progress', sent: 50 }, { type: 'pause' }, { type: 'resume' }, { type: 'cancel' },
    { type: 'fail', error: 'Lost.' }, { type: 'retry' }, { type: 'uploaded' }, { type: 'accepted' },
  ]
  const accepted: Record<Submission['name'], string[]> = {
    choosing: ['choose'],
    uploading: ['progress', 'pause', 'cancel', 'fail', 'uploaded'],
    paused: ['progress', 'resume', 'cancel'],
    failed: ['cancel', 'retry'],
    checking: ['accepted'],
    accepted: [],
  }

  test('a refused event returns the very same state, so nothing has changed', () => {
    for (const state of examples) for (const event of events) {
      const after = submission(state, event)
      expect(after === state, `${state.name} and ${event.type}`).toBe(!accepted[state.name].includes(event.type))
    }
  })

  test('data belongs to its state: a try again has no error, and starts where the film stopped', () => {
    const failed = examples[3]!
    const again = submission(failed, { type: 'retry' })
    expect(again).toEqual({ name: 'uploading', film: 'a.mp4', sent: 40, from: 40, tries: 2 })
    expect('error' in again).toBe(false)
    expect(submission(examples[1]!, { type: 'uploaded' })).toEqual({ name: 'checking', film: 'a.mp4' })
  })

  test('a guard: after three tries, Try again is refused', () => {
    const third: Submission = { name: 'failed', film: 'a.mp4', sent: 40, tries: 3, error: 'Lost.' }
    expect(submission(third, { type: 'retry' })).toBe(third)
  })

  test('the question: in paused, the part on its way counts, and the film stays paused', () => {
    const paused: Submission = { name: 'paused', film: 'harbour.mp4', sent: 40, tries: 1 }
    const log = vi.spyOn(console, 'log').mockImplementation(() => {})
    return import('./samples/question-late').then(() => {
      expect(log).toHaveBeenCalledWith({ ...paused, sent: 50 })
    })
  })

  test('the question with a bug: a report while paused starts the film again by itself', () => {
    const after = whilePaused({ name: 'paused', film: 'a.mp4', sent: 40, tries: 1 }, { type: 'progress', sent: 50 })
    expect(after).toEqual({ name: 'uploading', film: 'a.mp4', sent: 50, from: 50, tries: 1 })
  })
})

describe('the page', () => {
  test('the upload starts when uploading begins, and its reports do not start it again', async () => {
    const { jobs, report } = await choose(SubmitFilm)
    expect(jobs).toHaveLength(1)
    expect(jobs[0]).toMatchObject({ film: 'harbour.mp4', from: 0 })
    report(10)
    report(20)
    expect(status()).toBe('Sending harbour.mp4: 20%')
    expect(jobs).toHaveLength(1)
  })

  test('Pause stops it, the part on its way counts, and Resume starts from there', async () => {
    const { user, jobs, report, last } = await choose(SubmitFilm)
    report(30)
    await user.click(button('Pause')!)
    expect(jobs[0]!.stopped).toBe(true)
    act(() => jobs[0]!.reports.onProgress(40))
    expect(status()).toBe('Paused at 40%')
    expect(jobs).toHaveLength(1)
    await user.click(button('Resume')!)
    expect(jobs).toHaveLength(2)
    expect(last().from).toBe(40)
  })

  test('a failure shows its error; a new try has none; after three, no Try again', async () => {
    const { user, last } = await choose(SubmitFilm)
    act(() => last().reports.onFail('The connection was lost.'))
    expect(status()).toBe('The connection was lost. Try 1 of 3.')
    await user.click(button('Try again')!)
    expect(status()).toBe('Sending harbour.mp4: 0%')
    act(() => last().reports.onFail('The connection was lost.'))
    await user.click(button('Try again')!)
    act(() => last().reports.onFail('The connection was lost.'))
    expect(status()).toBe('The connection was lost. Try 3 of 3.')
    expect(button('Try again')).toBeNull()
    expect(button('Cancel')).not.toBeNull()
  })

  test('the buttons are the events the state takes', async () => {
    const { last, asked } = await choose(SubmitFilm)
    expect(screen.getAllByRole('button').map((b) => b.textContent)).toEqual(['Pause', 'Cancel'])
    act(() => last().reports.onDone())
    expect(status()).toBe('The festival is checking your film.')
    expect(screen.queryAllByRole('button')).toEqual([])
    act(() => asked[0]!.accept())
    expect(status()).toBe('harbour.mp4 is in the festival.')
  })

  test('Cancel stops the upload, and a late answer is refused', async () => {
    const { user, last, asked } = await choose(SubmitFilm)
    await user.click(button('Cancel')!)
    expect(last().stopped).toBe(true)
    act(() => { last().reports.onProgress(100); last().reports.onDone() })
    expect(status()).toBe('Choose the film you want to send.')
    expect(asked).toEqual([])
  })

  test('leaving the page stops the upload, and the check', async () => {
    const first = await choose(SubmitFilm)
    first.view.unmount()
    expect(first.last().stopped).toBe(true)
    const second = await choose(SubmitFilm)
    act(() => second.last().reports.onDone())
    second.view.unmount()
    expect(second.asked[0]!.stopped).toBe(true)
  })

  test('in Strict Mode, an upload that starts in a later state starts once', async () => {
    const { jobs } = await choose(SubmitFilm, true)
    expect(jobs).toHaveLength(1)
  })

  test('the types: an error exists only in failed', () => {
    const read = (state: Submission) => {
      if (state.name === 'uploading') {
        // @ts-expect-error: a state that uploads has no error
        return state.error as unknown
      }
      return state.name === 'failed' ? state.error : undefined
    }
    expect(read(start)).toBeUndefined()
  })
})

describe('with XState', () => {
  test('the same page: pause in a nested state, resume, a guard, and the review', async () => {
    const { user, jobs, report, last, asked } = await choose(WithXState)
    expect(jobs).toHaveLength(1)
    report(30)
    report(40)
    expect(jobs).toHaveLength(1)
    expect(status()).toBe('Sending harbour.mp4: 40%')
    await user.click(button('Pause')!)
    expect(jobs[0]!.stopped).toBe(true)
    // A stopped actor can no longer send: XState drops the part on its way, and Resume sends it again.
    act(() => jobs[0]!.reports.onProgress(50))
    expect(status()).toBe('Paused at 40%')
    await user.click(button('Resume')!)
    expect(last().from).toBe(40)
    for (let i = 1; i <= 3; i++) {
      act(() => last().reports.onFail('The connection was lost.'))
      expect(status()).toBe(`The connection was lost. Try ${i} of 3.`)
      if (i < 3) await user.click(button('Try again')!)
    }
    expect(button('Try again')).toBeNull()
    await user.click(button('Cancel')!)
    expect(status()).toBe('')
    await user.upload(screen.getByLabelText('Your film'), film)
    act(() => last().reports.onDone())
    expect(status()).toBe('The festival is checking your film.')
    act(() => asked[0]!.accept())
    expect(status()).toBe('harbour.mp4 is in the festival.')
  })

  test('Cancel, written once on the parent state, works in paused too, and stops the upload', async () => {
    const { user, last } = await choose(WithXState)
    await user.click(button('Pause')!)
    await user.click(button('Cancel')!)
    expect(last().stopped).toBe(true)
    expect(screen.getByLabelText('Your film')).toBeInTheDocument()
  })

  test('leaving the page stops the upload', async () => {
    const { view, last } = await choose(WithXState)
    view.unmount()
    expect(last().stopped).toBe(true)
  })
})

describe('the playground and the pretend services', () => {
  test('a part every wait; the part on its way arrives after stop; then nothing', () => {
    vi.useFakeTimers()
    vi.spyOn(console, 'log').mockImplementation(() => {})
    const seen: string[] = []
    const stop = pretendUpload(100)('a.mp4', 20, { onProgress: (n) => seen.push(`${n}`), onDone: () => seen.push('done'), onFail: (e) => seen.push(e) })
    vi.advanceTimersByTime(200)
    expect(seen).toEqual(['30', '40'])
    stop()
    vi.advanceTimersByTime(500)
    expect(seen).toEqual(['30', '40', '50'])
  })

  test('the pretend upload finishes at 100, fails on bad Wi-Fi, and the review accepts after its wait', () => {
    vi.useFakeTimers()
    const log = vi.spyOn(console, 'log').mockImplementation(() => {})
    const seen: string[] = []
    const reports = { onProgress: (n: number) => seen.push(`${n}`), onDone: () => seen.push('done'), onFail: (e: string) => seen.push(e) }
    pretendUpload(100)('a.mp4', 80, reports)
    vi.advanceTimersByTime(1000)
    expect(seen).toEqual(['90', '100', 'done'])
    expect(log).toHaveBeenCalledWith('Sending a.mp4 from 80%')
    seen.length = 0
    wifi.bad = true
    pretendUpload(100)('a.mp4', 0, reports)
    vi.advanceTimersByTime(1000)
    expect(seen).toEqual(['The connection was lost.'])
    const accept = vi.fn()
    pretendReview(300)('a.mp4', accept)
    vi.advanceTimersByTime(299)
    expect(accept).not.toHaveBeenCalled()
    vi.advanceTimersByTime(1)
    expect(accept).toHaveBeenCalledOnce()
  })

  test('the festival page sends a film, and the switch makes the Wi-Fi bad', async () => {
    vi.spyOn(console, 'log').mockImplementation(() => {})
    const user = userEvent.setup()
    render(<FestivalPage />)
    await user.click(screen.getByLabelText('Bad Wi-Fi'))
    expect(wifi.bad).toBe(true)
    await user.click(screen.getByLabelText('Bad Wi-Fi'))
    await user.upload(screen.getByLabelText('Your film'), film)
    await act(() => new Promise((resolve) => setTimeout(resolve, 450)))
    expect(status()).toBe('Sending harbour.mp4: 10%')
    expect(button('Pause')).not.toBeNull()
  })

  test('the recap: a failure offers Try again, which starts the upload again', async () => {
    vi.useFakeTimers()
    vi.spyOn(console, 'log').mockImplementation(() => {})
    wifi.bad = true
    render(<RecapUpload film="harbour.mp4" />)
    act(() => { vi.advanceTimersByTime(400) })
    expect(screen.getByRole('paragraph').textContent).toBe('failed Try again')
    wifi.bad = false
    act(() => screen.getByRole('button', { name: 'Try again' }).click())
    act(() => { vi.advanceTimersByTime(4000) })
    expect(screen.getByRole('paragraph').textContent).toBe('checking')
  })
})

describe('the mistakes', () => {
  test('an event answered before the state withdraws a film that was accepted', () => {
    expect(firstWrong.entry('accepted', 'withdraw')).toBe('withdrawn')
    expect(firstRight.entry('accepted', 'withdraw')).toBe('accepted')
    for (const entry of [firstWrong.entry, firstRight.entry]) {
      expect(entry('uploading', 'withdraw')).toBe('withdrawn')
      expect(entry('checking', 'withdraw')).toBe('withdrawn')
      expect(entry('uploading', 'uploaded')).toBe('checking')
    }
  })

  test('work started in a click goes on when the page leaves; in an effect it stops', async () => {
    for (const [Page, stops] of [[ClickWrong, false], [ClickRight, true]] as const) {
      const { jobs, upload } = fakeUpload()
      const view = render(<Page upload={upload} film="harbour.mp4" />)
      await userEvent.click(screen.getByRole('button', { name: 'Send harbour.mp4' }))
      await userEvent.click(screen.getByRole('button', { name: 'Pause' }))
      expect(jobs[0]!.stopped).toBe(true)
      view.unmount()
      const again = render(<Page upload={upload} film="harbour.mp4" />)
      await userEvent.click(screen.getByRole('button', { name: 'Send harbour.mp4' }))
      again.unmount()
      expect(jobs[1]!.stopped).toBe(stops)
    }
  })

  test('an effect that depends on the whole state starts the upload again at every report', () => {
    for (const [useUpload, starts] of [[everyWrong, 4], [everyRight, 1]] as const) {
      const { jobs, upload } = fakeUpload()
      let send!: (event: SubmissionEvent) => void
      function Page() {
        const [state, dispatch] = useReducer(submission, { name: 'uploading', film: 'a.mp4', sent: 0, from: 0, tries: 1 })
        send = dispatch
        useUpload(state, dispatch, upload)
        return null
      }
      render(<Page />)
      for (const sent of [10, 20, 30]) act(() => send({ type: 'progress', sent }))
      expect(jobs).toHaveLength(starts)
      expect(jobs.at(-1)!.from).toBe(starts === 1 ? 0 : 30)
    }
  })

  test('tabs that take every event: the table and useState do the same', async () => {
    for (const Tabs of [TabsWrong, TabsRight]) {
      const view = render(<Tabs />)
      await userEvent.click(screen.getByRole('button', { name: 'Rules' }))
      expect(screen.getByRole('button', { name: 'Rules' })).toHaveAttribute('aria-pressed', 'true')
      expect(screen.getByRole('button', { name: 'About' })).toHaveAttribute('aria-pressed', 'false')
      view.unmount()
    }
  })
})
