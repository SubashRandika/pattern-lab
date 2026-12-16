import type { Entry } from './files'

export function Tree({ entries }: { entries: Entry[] }) {
  return (
    <ul>
      {entries.map((entry) => (
        <li key={entry.name}>
          {entry.name}
          {entry.children && (
            <ul>
              {entry.children.map((child) => (
                <li key={child.name}>
                  {child.name}
                  {child.children && (
                    <ul>
                      {child.children.map((grandchild) => <li key={grandchild.name}>{grandchild.name}</li>)}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
          )}
        </li>
      ))}
    </ul>
  )
}
