// offices/parking/permit-page.tsx
import { useState } from 'react'

export function PermitPage() {
  const [text, setText] = useState('')
  const until = new Date(text)
  return (
    <form>
      <input placeholder="DD/MM/YYYY"
        onChange={(e) => setText(e.target.value)} />
      {text.length === 10 && <p style={{ color: '#a33c00' }}>
        Valid until {until.toLocaleDateString('en-GB', { dateStyle: 'long' })}
      </p>}
    </form>
  )
}
