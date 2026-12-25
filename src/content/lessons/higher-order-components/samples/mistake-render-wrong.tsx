import type { Id } from './shop'
import { withStock } from './with-stock-bridge'

function NoteCard({ id, left }: Id & { left: number }) {
  return <label>Note for {id} ({left} left) <input /></label>
}

export function NotePage({ id }: Id) {
  const CardWithStock = withStock<Id>(NoteCard)
  return <CardWithStock id={id} />
}
