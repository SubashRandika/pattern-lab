'use client'

import { useState } from 'react'

export function AddToBasket() {
  const [added, setAdded] = useState(false)
  return <button onClick={() => setAdded(true)}>{added ? 'In the basket' : 'Add to basket'}</button>
}
