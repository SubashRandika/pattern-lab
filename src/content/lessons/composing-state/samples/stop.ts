import { addHours, loadWeek } from './api'
import { timer } from './timer'
import { putWeek } from './week'

/** One event, two homes: the hours move from the timer to the week in one moment. */
export async function stopTimer() {
  const running = timer.get()
  if (!running || running.saving) return
  timer.markSaving()
  await addHours(running.project, running.minutes)
  const week = await loadWeek()
  putWeek(week)
  timer.clear()
}
