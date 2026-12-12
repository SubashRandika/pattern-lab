import { useState, type ChangeEventHandler } from 'react'

const Size = ({ onChange }: { onChange: ChangeEventHandler<HTMLSelectElement> }) => (
  <select aria-label="Size" onChange={onChange}><option>Small</option><option>Large</option></select>
)

export function Order() {
  const [size, setSize] = useState('Small')
  return <><Size onChange={(event) => setSize(event.target.value)} /><p>You order: {size}</p></>
}
