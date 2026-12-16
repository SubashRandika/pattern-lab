import { useState } from 'react'

export type Category = { id: string; name: string; products: number; children?: Category[] }

const total = ({ products, children = [] }: Category): number => children.reduce((sum, child) => sum + total(child), products)

function Item({ category }: { category: Category }) {
  const [open, setOpen] = useState(false)
  const { name, children = [] } = category
  const label = `${name} (${total(category)})`

  if (children.length === 0) return <li>{label}</li>
  return (
    <>
      <li><button aria-expanded={open} onClick={() => setOpen(!open)}>{label}</button></li>
      {open && children.map((child) => <Item key={child.id} category={child} />)}
    </>
  )
}

export function Categories({ categories }: { categories: Category[] }) {
  return <ul>{categories.map((category) => <Item key={category.id} category={category} />)}</ul>
}
