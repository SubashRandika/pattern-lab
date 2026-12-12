import { useState } from 'react'

export function Sizes() {
  const [sizes] = useState(['Small', 'Large'])
  return <ul>{sizes.map((size) => <li key={size}>{size}</li>)}</ul>
}
