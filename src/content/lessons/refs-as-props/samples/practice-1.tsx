import { useRef, useState, type ComponentProps } from 'react'

type AnswerFieldProps = ComponentProps<'input'> & { english: string }

function AnswerField({ english, value, onChange }: AnswerFieldProps) {
  return <label>“{english}” in Spanish <input value={value} onChange={onChange} /></label>
}

export function Practice() {
  const field = useRef<HTMLInputElement>(null)
  const [answer, setAnswer] = useState('')
  const [wrong, setWrong] = useState(false)

  function check() {
    setWrong(answer.trim() !== 'gato')
    field.current?.focus()
  }

  return (
    <>
      <AnswerField ref={field} english="cat" value={answer} onChange={(event) => setAnswer(event.target.value)} />
      <button onClick={check}>Check</button>
      {wrong && <p role="status">Not quite. Try again.</p>}
    </>
  )
}
