import { useRef, useState } from 'react'

export function AddressForm() {
  const street = useRef<HTMLInputElement>(null)
  const [city, setCity] = useState('')

  function save() {
    if (!street.current?.value) street.current?.focus()
  }

  return (
    <form onSubmit={(event) => { event.preventDefault(); save() }}>
      <input aria-label="Street" ref={street} />
      <input aria-label="City" value={city} onChange={(event) => setCity(event.target.value)} />
      <button>Save</button>
    </form>
  )
}
