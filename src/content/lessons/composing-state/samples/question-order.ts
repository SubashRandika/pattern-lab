import { addHours } from './api'
import { timer } from './timer'
import { readWeek } from './week'

// The week has 90 and 45 minutes. The timer has run for 25.
export async function stopTimer() {
  const running = timer.get()!
  timer.clear()
  await addHours(running.project, running.minutes)
  await readWeek()
}
