import { useState } from 'react'

export function InviteButton() {
  const [sent, setSent] = useState(false)

  return <button onClick={() => setSent(true)}>{sent ? 'Sent' : 'Invite'}</button>
}
