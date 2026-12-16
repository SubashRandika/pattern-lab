import { useState } from 'react'

export type Category = { id: string; name: string; products: number; children?: Category[] }
type ListProps = { categories: Category[]; open: string[]; onToggle: (name: string) => void }

const total = ({ products, children = [] }: Category): number => children.reduce((sum, child) => sum + total(child), products)

function List({ categories, open, onToggle }: ListProps) {
  return (
    <ul>
      {categories.map((category) => {
        const { id, name, children = [] } = category
        const label = `${name} (${total(category)})`
        if (children.length === 0) return <li key={id}>{label}</li>
        return (
          <li key={id}>
            <button aria-expanded={open.includes(name)} onClick={() => onToggle(name)}>{label}</button>
            {open.includes(name) && <List categories={children} open={open} onToggle={onToggle} />}
          </li>
        )
      })}
    </ul>
  )
}

export function Categories({ categories }: { categories: Category[] }) {
  const [open, setOpen] = useState<string[]>([])
  const toggle = (name: string) => setOpen(open.includes(name) ? open.filter((other) => other !== name) : [...open, name])
  return <List categories={categories} open={open} onToggle={toggle} />
}
