import type { Entry } from './files'

export function Tree({ entries }: { entries: Entry[] }) {
  return (
    <ul>
      {entries.map((entry) => <li key={entry.name}>{entry.name}</li>)}
    </ul>
  )
}
