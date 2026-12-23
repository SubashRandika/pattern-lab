import { useState } from 'react'
import { CodeField } from './code-field'
import { opens } from './lockers'

export function OpenLocker() {
  const [tries, setTries] = useState(0)

  function check(code: string) {
    if (!opens(12, code)) setTries(tries + 1)
  }

  return (
    <>
      <CodeField key={tries} onComplete={check} />
      <p role="alert">{tries > 0 && `Wrong code, ${tries} times`}</p>
    </>
  )
}
