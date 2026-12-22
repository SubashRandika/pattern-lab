export type Entry = { id: number; project: string; minutes: number }

/** A pretend server for the agency’s timesheets. `wait` is how long an answer takes, in milliseconds. */
export const server = {
  wait: 300,
  /** How many times the week was read. */
  reads: 0,
  entries: [
    { id: 1, project: 'Website', minutes: 90 },
    { id: 2, project: 'Logo', minutes: 45 },
  ] as Entry[],
}

const answer = () => new Promise((resolve) => setTimeout(resolve, server.wait))
const nextId = () => Math.max(0, ...server.entries.map((e) => e.id)) + 1

export async function loadWeek(): Promise<Entry[]> {
  server.reads++
  await answer()
  return server.entries
}

export async function addHours(project: string, minutes: number) {
  await answer()
  server.entries = [...server.entries, { id: nextId(), project, minutes }]
}

/** A colleague adds hours on another computer. Nobody tells this page. */
export function colleagueAdds(project: string, minutes: number) {
  server.entries = [...server.entries, { id: nextId(), project, minutes }]
}
