import { useContext, useState } from 'react'
import { ThemeContext } from './theme'

export function Total({ amount }: { amount: number | null }) {
  const theme = useContext(ThemeContext)
  const [open, setOpen] = useState(false)
  if (amount === null) return <p>Loading…</p>

  const [inEuros, setInEuros] = useState(true)
  return (
    <div className={theme}>
      <button onClick={() => setOpen(!open)}>Total</button>
      {open && <button onClick={() => setInEuros(!inEuros)}>{inEuros ? `€${amount}` : `$${amount}`}</button>}
    </div>
  )
}
