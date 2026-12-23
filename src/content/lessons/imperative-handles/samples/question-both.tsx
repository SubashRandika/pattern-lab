import { useRef } from 'react'
import { CodeField, type CodeHandle } from './code-field'

const focused = () => document.activeElement?.getAttribute('aria-label')

export function Kiosk() {
  const field = useRef<CodeHandle>(null)

  function startAgain() {
    field.current?.clear()
    console.log(focused())
    field.current?.focus()
    console.log(focused())
  }

  return (
    <>
      <CodeField ref={field} onComplete={() => {}} />
      <button onClick={startAgain}>Start again</button>
    </>
  )
}
