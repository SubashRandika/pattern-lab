export type Category = { id: string; name: string; children: Category[] }

export function Item({ category, above = [] }: { category: Category; above?: string[] }) {
  if (above.includes(category.id)) return <li>{category.name} (see above)</li>
  return (
    <li>
      {category.name}
      <ul>{category.children.map((child) => <Item key={child.id} category={child} above={[...above, category.id]} />)}</ul>
    </li>
  )
}
