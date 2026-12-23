import { useMemo, useRef, type ComponentProps } from 'react'
import { mergeRefs } from './merge-refs'

type TextFieldProps = ComponentProps<'input'> & { label: string; onClear(): void }

/** It needs the element too: one callback fills both refs. */
export function TextField({ label, onClear, ref, ...rest }: TextFieldProps) {
  const own = useRef<HTMLInputElement>(null)
  const both = useMemo(() => mergeRefs(own, ref), [ref])
  const clear = () => { onClear(); own.current?.focus() }
  return (
    <div>
      <label>{label} <input ref={both} {...rest} /></label>
      <button type="button" onClick={clear}>Clear</button>
    </div>
  )
}

type AnswerFieldProps = Omit<TextFieldProps, 'label'> & { english: string }

/** In the middle: name the ref, and hand it on. */
export function AnswerField({ english, ref, ...field }: AnswerFieldProps) {
  return <TextField label={`“${english}” in Spanish`} ref={ref} {...field} />
}
