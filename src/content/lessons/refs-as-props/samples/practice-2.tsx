import { useRef, useState, type ComponentProps, type Ref } from 'react'

type TextFieldProps = ComponentProps<'input'> & { label: string; onClear: () => void }

/** Version 2 of the design system's field, with a Clear button. */
function TextField({ label, onClear, ...rest }: TextFieldProps) {
  const own = useRef<HTMLInputElement>(null)
  return (
    <div>
      <label>{label} <input {...rest} ref={own} /></label>
      <button type="button" onClick={() => { onClear(); own.current?.focus() }}>Clear</button>
    </div>
  )
}

type AnswerFieldProps = { english: string; value: string; onChange: (value: string) => void; ref?: Ref<HTMLInputElement> }

function AnswerField({ english, value, onChange, ref }: AnswerFieldProps) {
  return <TextField label={`“${english}” in Spanish`} ref={ref} value={value} onChange={(event) => onChange(event.target.value)} onClear={() => onChange('')} />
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
      <AnswerField ref={field} english="cat" value={answer} onChange={setAnswer} />
      <button onClick={check}>Check</button>
      {wrong && <p role="status">Not quite. Try again.</p>}
    </>
  )
}
