export type Category = { id: string; name: string; children: Category[] }

export function Item({ category }: { category: Category }) {
  return (
    <li>
      {category.name}
      <ul>{category.children.map((child) => <Item key={child.id} category={child} />)}</ul>
    </li>
  )
}
