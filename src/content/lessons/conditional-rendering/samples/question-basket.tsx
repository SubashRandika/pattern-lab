export function Basket({ items }: { items: string[] }) {
  return (
    <p>
      Basket: {items.length && 'full'}
      {items.length > 0 && '!'}
    </p>
  )
}
