import { useRef, useState } from 'react'
import { CodeField, type CodeHandle } from './code-field'
import { opens } from './lockers'

export function OpenLocker() {
  const field = useRef<CodeHandle>(null)
  const [tries, setTries] = useState(0)

  function check(code: string) {
    if (opens(12, code)) return
    setTries(tries + 1)
    field.current?.clear()
  }

  return (
    <>
      <CodeField ref={field} onComplete={check} />
      <p role="alert">{tries > 0 && `Wrong code, ${tries} times`}</p>
    </>
  )
}
