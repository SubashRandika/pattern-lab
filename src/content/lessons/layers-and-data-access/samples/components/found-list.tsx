// components/found-list.tsx
import { getItems } from '../data/items'
import { keptUntil } from '../rules/item'
import { ClaimButton } from './claim-button'

export async function FoundList() {
  const items = await getItems()
  return (
    <ul>
      {items.filter((item) => !item.claimed).map((item) => (
        <li key={item.id}>
          {item.name}, found on {item.foundAt.toLocaleDateString('en-GB')}.
          We keep it until {keptUntil(item).toLocaleDateString('en-GB')}.
          <ClaimButton id={item.id} />
        </li>
      ))}
    </ul>
  )
}
