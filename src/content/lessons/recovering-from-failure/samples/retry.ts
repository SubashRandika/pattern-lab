import { HttpError } from './bikes'

/** A failure that can pass if you wait: a busy server, or no connection. `fetch` fails with a TypeError when it cannot reach the server. */
export function canPass(error: unknown) {
  return (error instanceof HttpError && [429, 502, 503, 504].includes(error.status)) || error instanceof TypeError
}

/** Tries again after a failure that can pass, waiting twice as long each time, and gives up after `tries`. */
export async function withRetries<T>(load: () => Promise<T>, tries = 3, firstWait = 1000): Promise<T> {
  for (let attempt = 1; ; attempt++) {
    try {
      return await load()
    } catch (error) {
      if (attempt === tries || !canPass(error)) throw error
      await new Promise((resolve) => setTimeout(resolve, firstWait * 2 ** (attempt - 1)))
    }
  }
}
