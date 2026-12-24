// data/items.ts
type Item = { id: number; name: string; foundAt: Date }
type ServerItem = { item_no: number; label: string; found_at: string }

function toItem(row: ServerItem): Item {
  return { id: row.item_no, name: row.label, foundAt: new Date(row.found_at) }
}

export async function getItems() {
  const response = await fetch('https://api.lost.example/items')
  if (!response.ok) throw new Error(`The items answered ${response.status}`)
  const rows: ServerItem[] = await response.json()
  return rows.map(toItem)
}

// components/found-list.tsx
export async function FoundList() {
  const items = await getItems()
  return <ul>{items.map((item) => <li key={item.id}>{item.name}</li>)}</ul>
}
