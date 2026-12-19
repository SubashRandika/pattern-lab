import { HttpError } from './bikes'

/** The bikes that the server has unlocked for you, and charged for. */
export const unlocked: string[] = []
const done = new Set<string>()
let answersLost = 1

/** Unlocks a bike. The server does it once for each `requestId`. The first answer is lost on its way back: 504. */
export async function unlockBike(code: string, requestId: string = crypto.randomUUID()): Promise<string> {
  await new Promise((resolve) => setTimeout(resolve, 500))
  if (!done.has(requestId)) {
    done.add(requestId)
    unlocked.push(code)
  }
  if (answersLost > 0) {
    answersLost--
    throw new HttpError(504)
  }
  return `A bike is unlocked at station ${code}.`
}
