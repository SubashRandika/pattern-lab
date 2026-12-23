import { useCallback, useRef, type ComponentProps } from 'react'

type TextFieldProps = ComponentProps<'input'> & { label: string; onClear: () => void }

export function TextField({ label, onClear, ref, ...rest }: TextFieldProps) {
  const own = useRef<HTMLInputElement>(null)
  const both = useCallback((node: HTMLInputElement | null) => {
    own.current = node
    if (typeof ref === 'function') ref(node)
    else if (ref) ref.current = node
    return () => {
      own.current = null
      if (typeof ref === 'function') ref(null)
      else if (ref) ref.current = null
    }
  }, [ref])

  return (
    <div>
      <label>{label} <input ref={both} {...rest} /></label>
      <button type="button" onClick={() => { onClear(); own.current?.focus() }}>Clear</button>
    </div>
  )
}
