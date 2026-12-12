import { useState } from 'react'

const goods = ['Flour', 'Salt', 'Yeast']

const Header = ({ count }: { count: number }) => <header>On your list: {count}</header>

const Shelf = ({ list, onToggle }: { list: string[]; onToggle: (name: string) => void }) =>
  goods.map((name) => (
    <label key={name}><input type="checkbox" checked={list.includes(name)} onChange={() => onToggle(name)} /> {name}</label>
  ))

export function Shop() {
  const [list, setList] = useState<string[]>([])
  const toggle = (name: string) =>
    setList((now) => (now.includes(name) ? now.filter((n) => n !== name) : [...now, name]))

  return (
    <>
      <Header count={list.length} />
      <Shelf list={list} onToggle={toggle} />
      <button onClick={() => setList([])} disabled={list.length === 0}>Empty the list</button>
    </>
  )
}
