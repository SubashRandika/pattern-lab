// data/items.ts
import type { Item } from '../rules/item'

const address = 'https://api.lost.example/items'

type ServerItem = {
  item_no: number
  label: string
  found_at: string
  state: 'S' | 'C'
}

function toItem(row: ServerItem): Item {
  return {
    id: row.item_no,
    name: row.label,
    foundAt: new Date(row.found_at),
    claimed: row.state === 'C',
  }
}

export async function getItems() {
  const response = await fetch(address)
  if (!response.ok) throw new Error(`The items answered ${response.status}`)
  const rows: ServerItem[] = await response.json()
  return rows.map(toItem)
}

export async function claimItem(id: number) {
  const response = await fetch(`${address}/${id}/claim`, { method: 'POST' })
  if (response.status === 409) return 'too-late'
  if (!response.ok) throw new Error(`The claim answered ${response.status}`)
  return 'claimed'
}
