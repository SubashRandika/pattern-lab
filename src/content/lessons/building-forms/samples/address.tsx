import { useState, type ChangeEvent } from 'react'

const empty = { street: '', city: '', country: 'Sri Lanka' }
type Address = typeof empty

export function AddressForm({ save }: { save: (address: Address) => void }) {
  const [address, setAddress] = useState(empty)

  const change = (event: ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setAddress({ ...address, [event.target.name]: event.target.value })

  return (
    <form onSubmit={(event) => { event.preventDefault(); save(address) }}>
      <label>Street <input name="street" value={address.street} onChange={change} /></label>
      <label>City <input name="city" value={address.city} onChange={change} /></label>
      <label>
        Country{' '}
        <select name="country" value={address.country} onChange={change}>
          <option>Sri Lanka</option>
          <option>India</option>
        </select>
      </label>
      <p>Goes to: {[address.street, address.city, address.country].filter(Boolean).join(', ')}</p>
      <button>Save</button>
    </form>
  )
}
