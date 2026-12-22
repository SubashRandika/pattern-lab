import { act, useState } from 'react'
import type { Check, CheckTools } from '@/content/challenge'
import type * as Solution from './solution/submit-film'

type Reports = Parameters<Solution.Upload>[2]

/** An upload that the check drives by hand. Each start is a job. */
function fakeServices() {
  const jobs: { film: string; from: number; reports: Reports; stopped: boolean }[] = []
  const checks: { film: string; accept: () => void; stopped: boolean }[] = []
  const upload: Solution.Upload = (film, from, reports) => {
    const job = { film, from, reports, stopped: false }
    jobs.push(job)
    return () => { job.stopped = true }
  }
  const review: Solution.Review = (film, accept) => {
    const job = { film, accept, stopped: false }
    checks.push(job)
    return () => { job.stopped = true }
  }
  return { jobs, checks, upload, review }
}

export default function checks({ SubmitFilm }: typeof Solution): Check[] {
  /** Renders the page with a button that takes it away and brings it back, and chooses harbour.mp4. */
  async function setUp(t: CheckTools) {
    const services = fakeServices()
    function Page() {
      const [open, setOpen] = useState(true)
      return (
        <>
          {open && <SubmitFilm upload={services.upload} review={services.review} />}
          <button onClick={() => setOpen(!open)}>{open ? 'Leave the page' : 'Come back'}</button>
        </>
      )
    }
    const choose = () => t.user.upload(t.screen.getByLabelText(/Your film/), new File(['…'], 'harbour.mp4', { type: 'video/mp4' }))
    t.render(<Page />)
    await choose()
    const last = () => services.jobs.at(-1)
    const status = () => t.screen.queryByRole('status')?.textContent ?? 'nothing'
    const button = (name: string) => t.screen.queryByRole('button', { name })
    const press = async (name: string) => {
      const found = button(name)
      t.expect(found !== null, `The page shows “${status()}”, and there is no ${name} button.`)
      await t.user.click(found!)
    }
    const report = (sent: number) => act(() => last()?.reports.onProgress(sent))
    const fail = () => act(() => last()?.reports.onFail('The connection was lost.'))
    const started = () => {
      t.expect(last() !== undefined, 'Choosing a film should start `upload(film, 0, reports)`. It was never called.')
      return last()!
    }
    return { ...services, choose, last, status, button, press, report, fail, started }
  }

  return [
    {
      name: 'Choosing a film starts one upload, and its reports do not start it again',
      async run(t) {
        const { jobs, report, status, started } = await setUp(t)
        const job = started()
        t.expect(job.film === 'harbour.mp4' && job.from === 0, `The upload started with “${job.film}” from ${job.from}%. Start harbour.mp4 from 0%.`)
        report(10)
        report(20)
        report(30)
        t.expect(status() === 'Sending harbour.mp4: 30%', `After a report of 30%, the page says “${status()}”.`)
        t.expect(jobs.length === 1, `Three reports, and the upload was started ${jobs.length} times. A report changes how much is sent, not the state’s name, so nothing should start again.`)
      },
    },
    {
      name: 'Pause stops the upload, and Resume goes on from where it stopped',
      async run(t) {
        const { started, report, press, status, last } = await setUp(t)
        const first = started()
        report(30)
        await press('Pause')
        t.expect(first.stopped, 'Pause was pressed, and the upload was never stopped. Call the function that `upload` returned.')
        t.expect(status() === 'Paused at 30%', `After Pause, the page says “${status()}”.`)
        await press('Resume')
        t.expect(last() !== first && last()?.from === 30, `Resume should start a new upload from 30%. ${last() === first ? 'None was started.' : `It started from ${last()?.from}%.`}`)
      },
    },
    {
      name: 'A report on its way while paused keeps the film paused',
      async run(t) {
        const { started, report, press, status, button, jobs } = await setUp(t)
        const first = started()
        report(30)
        await press('Pause')
        const before = jobs.length
        act(() => first.reports.onProgress(40))
        t.expect(status().startsWith('Paused at'), `The part that was on its way arrived after Pause, and the page says “${status()}”. In paused, a report must not start the film again.`)
        t.expect(button('Resume') !== null && button('Pause') === null, 'After the late report, the film is still paused: Resume should be there, and Pause should not.')
        t.expect(jobs.length === before, 'A report while paused started the upload again.')
      },
    },
    {
      name: 'Three failed tries leave no fourth',
      async run(t) {
        const { started, fail, press, status, button } = await setUp(t)
        started()
        for (const tryNumber of [1, 2]) {
          fail()
          t.expect(status() === `The connection was lost. Try ${tryNumber} of 3.`, `After failure ${tryNumber}, the page says “${status()}”.`)
          await press('Try again')
        }
        fail()
        t.expect(status() === 'The connection was lost. Try 3 of 3.', `After the third failure, the page says “${status()}”.`)
        t.expect(button('Try again') === null, 'Three tries have failed, and Try again is still there. Refuse a fourth, and do not offer it.')
      },
    },
    {
      name: 'A new try has no old error, and Try again is gone once the film is sent',
      async run(t) {
        const { started, fail, press, status, button, last } = await setUp(t)
        started()
        fail()
        await press('Try again')
        t.expect(!t.shown('The connection was lost.'), `The second try is sending, and the error of the first is still on the page. The page says “${status()}”. The error belongs to the failed state.`)
        act(() => { last()?.reports.onProgress(100); last()?.reports.onDone() })
        t.expect(status() === 'The festival is checking your film.', `The film was sent, and the page says “${status()}”.`)
        t.expect(button('Try again') === null, 'The festival is checking the film, and Try again is still there. A click would send the film again.')
      },
    },
    {
      name: 'Cancel stops the upload, and a late answer changes nothing',
      async run(t) {
        const { started, report, press, status } = await setUp(t)
        const job = started()
        report(90)
        await press('Cancel')
        t.expect(job.stopped, 'Cancel was pressed, and the upload was never stopped.')
        act(() => { job.reports.onProgress(100); job.reports.onDone() })
        t.expect(status() === 'Choose the film you want to send.', `After Cancel, the last part arrived with its answer, and the page says “${status()}”. In choosing, those events must change nothing.`)
        t.expect(t.screen.queryByLabelText(/Your film/) !== null, 'After Cancel, the field to choose a film should be back.')
      },
    },
    {
      name: 'Leaving the page stops the upload, and the check',
      async run(t) {
        const services = await setUp(t)
        const job = services.started()
        await services.press('Leave the page')
        t.expect(job.stopped, 'The page left while the film was sending, and the upload goes on. Stop it when the state ends, also when the component goes.')
        await services.press('Come back')
        await services.choose()
        act(() => { services.last()?.reports.onProgress(100); services.last()?.reports.onDone() })
        t.expect(services.checks.length > 0, 'The film was sent, and the festival was never asked to check it. Call `review(film, onAccepted)`.')
        await services.press('Leave the page')
        t.expect(services.checks.at(-1)!.stopped, 'The page left while the festival checked the film, and the check goes on. Stop it too.')
      },
    },
  ]
}
