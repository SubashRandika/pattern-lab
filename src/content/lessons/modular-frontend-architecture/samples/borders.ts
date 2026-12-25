import { readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'

type Graph = Record<string, string[]>

/** Which modules each module imports. */
export function importsOf(folder: string): Graph {
  const names = readdirSync(folder)
  return Object.fromEntries(names.map((name) => {
    const code = readdirSync(join(folder, name), { recursive: true })
      .map(String)
      .filter((file) => /\.tsx?$/.test(file))
      .map((file) => readFileSync(join(folder, name, file), 'utf8'))
      .join('\n')
    const uses = (other: string) =>
      other !== name && new RegExp(`from '[^']*/${other}['/]`).test(code)
    return [name, names.filter(uses)]
  }))
}

/** A way that ends where it began, such as rides, tickets, rides. */
export function findCircle(graph: Graph): string[] | undefined {
  function walk(way: string[]): string[] | undefined {
    for (const next of graph[way.at(-1)!] ?? []) {
      if (next === way[0]) return [...way, next]
      const circle = way.includes(next) ? undefined : walk([...way, next])
      if (circle) return circle
    }
  }
  return Object.keys(graph).map((name) => walk([name])).find(Boolean)
}
