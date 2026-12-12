import { useRef, useState } from 'react'

export function AddressForm() {
  const street = useRef<HTMLInputElement>(null)
  const [tried, setTried] = useState(false)
  const [city, setCity] = useState('')

  if (tried) street.current?.focus()

  return (
    <form onSubmit={(event) => { event.preventDefault(); setTried(true) }}>
      <input aria-label="Street" ref={street} />
      <input aria-label="City" value={city} onChange={(event) => setCity(event.target.value)} />
      <button>Save</button>
    </form>
  )
}
