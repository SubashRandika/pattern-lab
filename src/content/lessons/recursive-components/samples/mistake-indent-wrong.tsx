import type { Entry } from './files'

export function Item({ entry, depth = 0 }: { entry: Entry; depth?: number }) {
  return (
    <>
      <div style={{ paddingLeft: depth * 20 }}>{entry.name}</div>
      {entry.children?.map((child) => <Item key={child.name} entry={child} depth={depth + 1} />)}
    </>
  )
}

export const Tree = ({ entry }: { entry: Entry }) => <div><Item entry={entry} /></div>
