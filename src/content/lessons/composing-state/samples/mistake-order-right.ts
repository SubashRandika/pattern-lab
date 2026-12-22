import { addHours, loadWeek } from './api'
import { timer } from './timer'
import { putWeek } from './week'

export async function stopTimer() {
  const running = timer.get()
  if (!running || running.saving) return
  timer.markSaving()
  await addHours(running.project, running.minutes)
  putWeek(await loadWeek())
  timer.clear()
}
