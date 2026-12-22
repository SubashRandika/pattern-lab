import { addHours } from './api'
import { timer } from './timer'
import { readWeek } from './week'

export async function stopTimer() {
  const running = timer.get()
  if (!running) return
  timer.clear()
  await addHours(running.project, running.minutes)
  await readWeek()
}
