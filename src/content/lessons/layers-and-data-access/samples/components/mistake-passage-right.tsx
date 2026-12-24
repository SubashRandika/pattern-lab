// components/found-count.tsx
import { getItems } from '../data/items'

export async function FoundCount() {
  const items = await getItems()
  return <p>{items.length} things were handed in</p>
}
