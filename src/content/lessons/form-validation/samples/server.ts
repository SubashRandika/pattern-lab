import { checkEntry, type Entry, type Errors } from './rules'

export type Answer = { ok: true } | { ok: false; errors: Errors }

/** Bib names that other runners have, which only the server knows. `wait` is how long it takes. */
export const server = { wait: 400, taken: ['SPEEDY', 'ADA'], received: [] as Entry[] }

export async function submitEntry(entry: Entry): Promise<Answer> {
  server.received.push(entry)
  await new Promise((resolve) => setTimeout(resolve, server.wait))
  // The same rules as the page, because a request can come from anywhere.
  const errors = checkEntry(entry)
  if (server.taken.includes(entry.bibName.trim().toUpperCase())) errors.bibName = 'Another runner has this name on their bib. Choose another.'
  return Object.keys(errors).length > 0 ? { ok: false, errors } : { ok: true }
}
