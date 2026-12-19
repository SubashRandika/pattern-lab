export type Station = { code: string; name: string; bikes: number; docks: number }

/** A request that failed, with the status that the server answered. */
export class HttpError extends Error {
  constructor(readonly status: number) {
    super(`The server answered ${status}`)
  }
}

const stations: Record<string, Station> = {
  '1001': { code: '1001', name: 'Riverside Docks', bikes: 6, docks: 9 },
  '1002': { code: '1002', name: 'Market Square', bikes: 2, docks: 13 },
}
const taken: Record<string, number> = {}

/** For trying things out: the next `busyFor` requests answer 503, as a busy server does. */
export const server = { busyFor: 0, requests: 0 }

const wait = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms))

/** Asks the server once. Station 1003 has closed, so the server answers 404. Every answer has one bike fewer. */
export async function fetchStation(code: string): Promise<Station> {
  server.requests++
  await wait(300)
  if (server.busyFor > 0) {
    server.busyFor--
    throw new HttpError(503)
  }
  const station = stations[code]
  if (!station) throw new HttpError(404)
  taken[code] = (taken[code] ?? -1) + 1
  return { ...station, bikes: Math.max(0, station.bikes - taken[code]) }
}
