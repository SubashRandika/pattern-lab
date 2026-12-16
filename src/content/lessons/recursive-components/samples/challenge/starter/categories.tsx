import { useState } from 'react'

export type Category = { id: string; name: string; products: number; children?: Category[] }

export function Categories({ categories }: { categories: Category[] }) {
  const [open, setOpen] = useState('')
  return (
    <ul>
      {categories.map((category) => (
        <li key={category.id}>
          <button aria-expanded={open === category.id} onClick={() => setOpen(open === category.id ? '' : category.id)}>
            {category.name} ({category.products})
          </button>
          {open === category.id && (
            <ul>{category.children?.map((child) => <li key={child.id}>{child.name} ({child.products})</li>)}</ul>
          )}
        </li>
      ))}
    </ul>
  )
}
