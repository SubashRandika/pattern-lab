import { useState } from 'react'

const tools = [{ id: 'hose', name: 'Hose' }]

export function Shed() {
  const [open, setOpen] = useState(true)
  const add = () => { tools.push({ id: 'rake', name: 'Rake' }) }
  return (
    <>
      <button onClick={add}>Add the rake</button>
      <button onClick={() => setOpen(!open)}>
        {open ? 'Close' : 'Open'} the door
      </button>
      <p>{tools.map((tool) => tool.name).join(', ')}</p>
    </>
  )
}
