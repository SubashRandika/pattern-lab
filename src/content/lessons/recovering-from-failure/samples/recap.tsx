import { startTransition, use, useEffect } from 'react'
import { HttpError } from './bikes'
import { refreshStation, type Snapshot } from './station'

// Retry what can pass, a few times, waiting longer each time. Give up on the rest at once.
export async function withRetries<T>(load: () => Promise<T>, tries = 3, firstWait = 1000): Promise<T> {
  for (let attempt = 1; ; attempt++) {
    try { return await load() } catch (error) {
      if (attempt === tries || !(error instanceof HttpError && error.status === 503)) throw error
      await new Promise((resolve) => setTimeout(resolve, firstWait * 2 ** (attempt - 1))) // 1 s, 2 s, …
    }
  }
}

// Refresh while the numbers are on screen. A refresh that fails gives the last numbers again.
// Try again: setSnapshot(loadStation(code)), and a new key for the error boundary.
export function Bikes({ code, snapshot, setSnapshot }: { code: string; snapshot: Promise<Snapshot>; setSnapshot: (next: Promise<Snapshot>) => void }) {
  const { station, failedAt } = use(snapshot)
  useEffect(() => {
    const timer = setTimeout(() => startTransition(() => setSnapshot(refreshStation(code, snapshot))), 30_000)
    return () => clearTimeout(timer)
  }, [code, snapshot, setSnapshot])
  return <p>{station?.bikes ?? 'No'} bikes{failedAt ? ', not updated' : ''}</p>
}
