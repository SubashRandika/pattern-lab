// components/member-search.tsx
'use client'
import { useState } from 'react'

export function MemberSearch() {
  const [text, setText] = useState('')
  return (
    <label>
      Find a member
      <input value={text} onChange={(event) => setText(event.target.value)} />
    </label>
  )
}
