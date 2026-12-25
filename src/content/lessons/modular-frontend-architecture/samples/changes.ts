/**
 * How often two modules changed in one commit. `log` comes from
 * git log -200 --name-only --format=commit%n
 */
export function changedTogether(log: string) {
  const count: Record<string, number> = {}
  for (const commit of log.split(/^commit$/m)) {
    const paths = commit.matchAll(/^src\/modules\/([^/]+)\//gm)
    const names = [...new Set([...paths].map((path) => path[1]!))].sort()
    names.forEach((one, i) => {
      for (const other of names.slice(i + 1)) {
        const pair = `${one} + ${other}`
        count[pair] = (count[pair] ?? 0) + 1
      }
    })
  }
  return count
}
