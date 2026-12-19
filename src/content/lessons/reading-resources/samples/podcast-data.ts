export type Episode = { id: number; title: string; minutes: number }
export type Line = { at: string; text: string }

export const episodes: Episode[] = [
  { id: 41, title: 'Bees on the roof', minutes: 32 },
  { id: 42, title: 'The last night bus', minutes: 28 },
  { id: 43, title: 'Live from the allotment', minutes: 45 },
]

const transcripts: Record<number, Line[]> = {
  41: [{ at: '0:00', text: 'Welcome to Small Hours. Tonight: bees.' }, { at: '0:14', text: 'Ruth keeps four hives on a hotel roof.' }],
  42: [{ at: '0:00', text: 'The N29 leaves at ten past three.' }, { at: '0:11', text: 'Dev has driven it for eleven years.' }],
  // 43 was recorded live, and has no transcript.
}

/** Change to true to see what happens when the server does not answer. */
export const server = { down: false }

/** What the server says when it has nothing to send. */
export class NotFound extends Error {}

const wait = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms))

export async function getEpisode(id: number): Promise<Episode> {
  await wait(100)
  const episode = episodes.find((e) => e.id === id)
  if (!episode) throw new NotFound(`There is no episode ${id}`)
  return episode
}

/** Asks the server at every call. It takes a second. */
export async function fetchTranscript(id: number): Promise<Line[]> {
  await wait(1000)
  if (server.down) throw new Error('The server did not answer')
  const lines = transcripts[id]
  if (!lines) throw new NotFound(`Episode ${id} has no transcript`)
  return lines
}

/** Starts loading a transcript. “No transcript” becomes null. Every other failure stays a failure. */
export function loadTranscript(id: number): Promise<Line[] | null> {
  return fetchTranscript(id).catch((error: unknown) => {
    if (error instanceof NotFound) return null
    throw error
  })
}
