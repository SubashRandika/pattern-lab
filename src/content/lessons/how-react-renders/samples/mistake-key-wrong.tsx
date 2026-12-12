import { useState } from 'react'

export function Code() {
  const [code, setCode] = useState('')
  const complete = code.length >= 4
  return (
    <form key={complete ? 'complete' : 'typing'}>
      <label>Code <input value={code} onChange={(event) => setCode(event.target.value)} /></label>
      <p>{complete ? 'That is enough' : 'At least 4 digits'}</p>
    </form>
  )
}
