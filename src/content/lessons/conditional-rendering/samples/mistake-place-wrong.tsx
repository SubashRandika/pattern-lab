import { useState } from 'react'

export function Customer() {
  const [company, setCompany] = useState(false)
  return (
    <>
      <button onClick={() => setCompany(!company)}>{company ? 'I am a person' : 'I am a company'}</button>
      {company ? <input aria-label="Tax number" /> : <input aria-label="Birthday" />}
    </>
  )
}
