/** What an upload tells the page. */
export type Reports = {
  onProgress: (sent: number) => void
  onDone: () => void
  onFail: (error: string) => void
}
/** Starts sending a film from `from` per cent, and returns a function that stops it. */
export type Upload = (film: string, from: number, reports: Reports) => () => void
/** Starts the festival’s check of a film, and returns a function that stops it. */
export type Review = (film: string, onAccepted: () => void) => () => void

/** The “Bad Wi-Fi” switch: while it is on, the next part fails. */
export const wifi = { bad: false }

/** A pretend upload: a part of 10% every `wait` milliseconds. The part on its way still arrives after `stop`. */
export function pretendUpload(wait = 400): Upload {
  return (film, from, reports) => {
    console.log(`Sending ${film} from ${from}%`)
    let sent = from
    let stopping = false
    const timer = setInterval(() => {
      if (wifi.bad && !stopping) {
        clearInterval(timer)
        return reports.onFail('The connection was lost.')
      }
      sent = Math.min(sent + 10, 100)
      reports.onProgress(sent)
      if (sent === 100) reports.onDone()
      if (sent === 100 || stopping) clearInterval(timer)
    }, wait)
    return () => {
      stopping = true
    }
  }
}

/** A pretend check by the festival: it accepts every film after `wait` milliseconds. */
export function pretendReview(wait = 1500): Review {
  return (film, onAccepted) => {
    const timer = setTimeout(onAccepted, wait)
    return () => clearTimeout(timer)
  }
}
