// system/catalogue.ts
const statuses = ['trial', 'stable', 'leaving'] as const
type Meta = { title: string; tags?: string[] }
type StoryFile = { default: Meta }

/** One entry for each file of stories. */
export function catalogue(files: StoryFile[]) {
  return files.map(({ default: meta, ...stories }) => ({
    name: meta.title,
    status: statuses.find((status) => meta.tags?.includes(status)),
    states: Object.keys(stories),
  }))
}

/** What offices can use, although nobody has shown it or judged it. */
export function unfinished(system: object, files: StoryFile[]) {
  const ready = catalogue(files).filter((entry) => entry.status)
  const names = new Set(ready.map((entry) => entry.name))
  return Object.keys(system).filter((name) => !names.has(name))
}
