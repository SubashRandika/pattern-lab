import { useState } from 'react'

const Size = ({ onChoose }: { onChoose: (size: string) => void }) => (
  <select aria-label="Size" onChange={(event) => onChoose(event.target.value)}><option>Small</option><option>Large</option></select>
)

export function Order() {
  const [size, setSize] = useState('Small')
  return <><Size onChoose={setSize} /><p>You order: {size}</p></>
}
