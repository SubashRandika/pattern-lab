// src/dose-counter.tsx
'use client'
import { useState } from 'react'

export function DoseCounter() {
  const [tablets, setTablets] = useState(1)
  const add = () => setTablets(tablets + 1)
  return <button onClick={add}>{`Tablets: ${tablets}`}</button>
}
