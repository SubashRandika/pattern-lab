import { useState } from 'react'
import { CostumeCard } from './costume-card'
import { changeLeft, CustomerContext } from './shop'

export function ShopPage() {
  const [member, setMember] = useState(false)
  return (
    <CustomerContext value={member}>
      <CostumeCard id="Pirate" />
      <button onClick={() => changeLeft('Pirate', -1)}>Hire it</button>
      <button onClick={() => changeLeft('Pirate', 1)}>Give it back</button>
      <button onClick={() => setMember(!member)}>
        {member ? 'Sign out' : 'Sign in as a member'}
      </button>
    </CustomerContext>
  )
}
