import { useId, useState } from 'react'

export function Info() {
  const [open, setOpen] = useState(false)
  const id = useId()
  const show = () => setOpen(true)
  const hide = () => setOpen(false)
  return (
    <>
      <button onMouseEnter={show} onMouseLeave={hide} onFocus={show} onBlur={hide} aria-describedby={open ? id : undefined}>Size</button>
      {open && <p id={id}>The long side, in pixels</p>}
    </>
  )
}
