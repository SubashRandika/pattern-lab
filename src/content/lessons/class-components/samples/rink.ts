/** Stands for the server of the rink. It knows the pairs of each size. */
const pairs = new Map([[38, 5], [42, 2]])
const watchers = new Set<{ size: number; tell: (left: number) => void }>()

/** Tells how many pairs are left, now and after each change. */
export function watch(size: number, tell: (left: number) => void) {
  const watcher = { size, tell }
  watchers.add(watcher)
  tell(pairs.get(size) ?? 0)
  return () => { watchers.delete(watcher) }
}

function change(size: number, by: number) {
  pairs.set(size, Math.max(0, (pairs.get(size) ?? 0) + by))
  for (const watcher of watchers) {
    if (watcher.size === size) watcher.tell(pairs.get(size)!)
  }
}

export const hire = (size: number) => change(size, -1)
export const giveBack = (size: number) => change(size, 1)

/** Takes a second, as a real server might. */
export const reserve = (size: number) =>
  new Promise<number>((done) => setTimeout(() => done(size), 1000))
