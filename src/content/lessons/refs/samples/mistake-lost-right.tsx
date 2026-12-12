import { useRef, useState } from 'react'

export function Filter() {
  const [open, setOpen] = useState(true)
  const opener = useRef<HTMLButtonElement>(null)
  const close = () => {
    setOpen(false)
    opener.current?.focus()
  }
  return (
    <>
      <button ref={opener} aria-expanded={open} onClick={() => setOpen(!open)}>Filter</button>
      {open && <div><label><input type="checkbox" /> Vegan</label><button onClick={close}>Done</button></div>}
    </>
  )
}
