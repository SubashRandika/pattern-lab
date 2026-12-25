import type { Id } from './shop'
import { withStock } from './with-stock-bridge'

function NoteCard({ id, left }: Id & { left: number }) {
  return <label>Note for {id} ({left} left) <input /></label>
}

const CardWithStock = withStock<Id>(NoteCard)

export function NotePage({ id }: Id) {
  return <CardWithStock id={id} />
}
