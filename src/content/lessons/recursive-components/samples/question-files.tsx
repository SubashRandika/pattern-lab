import type { Entry } from './files'

/** How many files there are in an entry. A file counts as one. */
function countFiles(entry: Entry): number {
  if (!entry.children) return 1
  return entry.children
    .map((child) => (child.children ? child.children.length : 1))
    .reduce((sum, count) => sum + count, 0)
}

const photos: Entry = { name: 'photos', children: [
  { name: '2026', children: [{ name: 'may', children: [{ name: 'a.jpg' }, { name: 'b.jpg' }, { name: 'c.jpg' }] }] },
] }

export const App = () => <p>{photos.name}: {countFiles(photos)}</p>
