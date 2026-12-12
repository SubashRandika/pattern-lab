import { useState } from 'react'

export function Customer() {
  const [company, setCompany] = useState(false)
  return (
    <>
      <button onClick={() => setCompany(!company)}>{company ? 'I am a person' : 'I am a company'}</button>
      {company ? <input key="tax" aria-label="Tax number" /> : <input key="birthday" aria-label="Birthday" />}
    </>
  )
}
