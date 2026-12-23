import type { Sailing } from './company'

export function SailingList({ sailings }: { sailings: Sailing[] }) {
  return (
    <ul>
      {sailings.map(({ id, leaves, to }) => (
        <li key={id}>
          {leaves} to {to}
        </li>
      ))}
    </ul>
  )
}
