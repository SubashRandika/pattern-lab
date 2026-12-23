import { useMemo, useRef, type ComponentProps } from 'react'
import { mergeRefs } from './merge-refs'

type TextFieldProps = ComponentProps<'input'> & { label: string; onClear: () => void }

/** The design system's field. Its Clear button keeps the cursor in the field. */
export function TextField({ label, onClear, ref, ...rest }: TextFieldProps) {
  const own = useRef<HTMLInputElement>(null)
  const both = useMemo(() => mergeRefs(own, ref), [ref])

  function clear() {
    onClear()
    own.current?.focus()
  }

  return (
    <div>
      <label>{label} <input ref={both} {...rest} /></label>
      <button type="button" onClick={clear}>Clear</button>
    </div>
  )
}
