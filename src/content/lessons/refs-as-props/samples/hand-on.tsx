import type { ComponentProps } from 'react'

type FieldProps = ComponentProps<'input'>

/** Names the ref, and hands it on. */
export function Named({ ref, ...rest }: FieldProps) {
  return <input ref={ref} {...rest} />
}

/** Hands it on with everything else. */
export function Spread(props: FieldProps) {
  return <input {...props} />
}

/** Takes what it uses. The ref stops here. */
export function Dropped({ value, onChange }: FieldProps) {
  return <input value={value} onChange={onChange} />
}
