// components/found-list.tsx
type ServerItem = {
  item_no: number
  label: string
  found_at: string
  state: 'S' | 'C'
}

const address = 'https://api.lost.example/items'

export async function FoundList() {
  const response = await fetch(address)
  const items: ServerItem[] = await response.json()
  return (
    <ul>
      {items.filter((item) => item.state === 'S').map((item) => (
        <li key={item.item_no}>
          {item.label}, found on{' '}
          {new Date(item.found_at).toLocaleDateString('en-GB')}
        </li>
      ))}
    </ul>
  )
}
