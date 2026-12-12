import { useState } from 'react'

export function Filter() {
  const [open, setOpen] = useState(true)
  if (!open) return <button onClick={() => setOpen(true)}>Filter</button>
  return <div><label><input type="checkbox" /> Vegan</label><button onClick={() => setOpen(false)}>Done</button></div>
}
