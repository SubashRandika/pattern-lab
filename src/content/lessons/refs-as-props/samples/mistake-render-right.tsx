import { useMemo, useRef, useState, type ComponentProps } from 'react'
import { mergeRefs } from './merge-refs'

type TextFieldProps = ComponentProps<'input'> & { label: string; onClear: () => void }

function TextField({ label, onClear, ref, ...rest }: TextFieldProps) {
  const own = useRef<HTMLInputElement>(null)
  const both = useMemo(() => mergeRefs(own, ref), [ref])
  return (
    <div>
      <label>{label} <input ref={both} {...rest} /></label>
      <button type="button" onClick={() => { onClear(); own.current?.focus() }}>Clear</button>
    </div>
  )
}

/** On a phone, the page brings the field into view when it appears. */
const showField = (node: HTMLInputElement | null) => node?.scrollIntoView({ block: 'center' })

export function Practice() {
  const [answer, setAnswer] = useState('')
  return <TextField label="“cat” in Spanish" ref={showField} value={answer} onChange={(event) => setAnswer(event.target.value)} onClear={() => setAnswer('')} />
}
