export type Flight = { id: string; to: string; time: string; gate: string }

const departures: Flight[] = [
  { id: 'BA117', to: 'London Heathrow', time: '09:40', gate: 'B12' },
  { id: 'EZ204', to: 'London Gatwick', time: '10:15', gate: 'A3' },
  { id: 'TP431', to: 'Lisbon', time: '11:05', gate: 'C7' },
  { id: 'UA900', to: 'Los Angeles', time: '12:30', gate: 'D1' },
  { id: 'AF812', to: 'Lyon', time: '13:20', gate: 'B4' },
  { id: 'SK311', to: 'Oslo', time: '14:55', gate: 'A9' },
]
const statuses: Record<string, string> = { BA117: 'on time', EZ204: 'delayed', TP431: 'boarding', UA900: 'on time', AF812: 'gate closed', SK311: 'on time' }

/** What the airport’s server did. Set `down` to make every search fail. */
export const server = { started: [] as string[], stopped: [] as string[], finished: [] as string[], alerts: [] as string[], down: false }

const matching = (query: string) => departures.filter((f) => f.to.toLowerCase().startsWith(query.toLowerCase()))
/** One letter matches many flights and takes longer. A search without a match looks everywhere, for 5 seconds. */
const timeFor = (query: string) => (matching(query).length === 0 ? 5000 : query.length === 1 ? 900 : 500)

/** Works until it answers, or until the signal aborts. */
function work<T>(name: string, ms: number, answer: () => T, signal?: AbortSignal): Promise<T> {
  return new Promise((resolve, reject) => {
    if (signal?.aborted) {
      reject(signal.reason)
      return
    }
    server.started.push(name)
    const stop = () => {
      clearTimeout(timer)
      server.stopped.push(name)
      reject(signal!.reason)
    }
    const timer = setTimeout(() => {
      signal?.removeEventListener('abort', stop)
      server.finished.push(name)
      try {
        resolve(answer())
      } catch (error) {
        reject(error)
      }
    }, ms)
    signal?.addEventListener('abort', stop, { once: true })
  })
}

export function searchFlights(query: string, { signal }: { signal?: AbortSignal } = {}): Promise<Flight[]> {
  if (server.down) return work(query, 200, () => { throw new Error('503 Service Unavailable') }, signal)
  return work(query, timeFor(query), () => matching(query), signal)
}

export function getStatus(id: string, { signal }: { signal?: AbortSignal } = {}): Promise<string> {
  return work(`status ${id}`, 300, () => statuses[id]!, signal)
}

/** Keeps the alert as soon as the request arrives, after 0.1 seconds, and answers after 0.4. */
export function saveAlert(id: string, { signal }: { signal?: AbortSignal } = {}): Promise<void> {
  const arrives = setTimeout(() => server.alerts.push(id), 100)
  // Aborting before the request arrives keeps it from the server. After that, the alert is kept anyway.
  signal?.addEventListener('abort', () => clearTimeout(arrives), { once: true })
  return work(`alert ${id}`, 400, () => undefined, signal)
}
