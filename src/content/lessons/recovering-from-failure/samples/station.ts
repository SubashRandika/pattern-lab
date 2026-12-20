import { fetchStation, HttpError, type Station } from './bikes'
import { withRetries } from './retry'

/** What the page shows: the station, or null when it does not exist, and when it was loaded. */
export type Snapshot = { station: Station | null; updatedAt: number; failedAt: number | null }

/** The first load, with retries. A station that does not exist is an answer, and is not retried. */
export function loadStation(code: string): Promise<Snapshot> {
  return withRetries(() => fetchStation(code)).then(
    (station) => ({ station, updatedAt: Date.now(), failedAt: null }),
    (error: unknown) => {
      if (error instanceof HttpError && error.status === 404) return { station: null, updatedAt: Date.now(), failedAt: null }
      throw error
    },
  )
}

/** A refresh, with one try: the next refresh is the retry. If it fails, the last numbers stay, with the time of the failure. */
export function refreshStation(code: string, last: Promise<Snapshot>): Promise<Snapshot> {
  return last.then(async (previous) => {
    try {
      return { station: await fetchStation(code), updatedAt: Date.now(), failedAt: null }
    } catch {
      return { ...previous, failedAt: Date.now() }
    }
  })
}

/** Says what failed, and what to do about it. */
export function whatFailed(error: unknown): string {
  if (error instanceof HttpError && error.status === 503) return 'The bike server is busy, so this station could not be loaded. Wait a minute, then try again.'
  if (error instanceof TypeError) return 'The page could not reach the bike server. Check your connection, then try again.'
  return 'This station could not be loaded. Try again, or come back later.'
}
