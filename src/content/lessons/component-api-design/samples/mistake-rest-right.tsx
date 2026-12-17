import type { ComponentProps } from 'react'

/** `className` is for the box around the field. All other props go to the input. */
type TextFieldProps = ComponentProps<'input'> & { label: string }

export function TextField({ label, className = '', ...rest }: TextFieldProps) {
  return (
    <div className={`field ${className}`}>
      <label>{label} <input {...rest} /></label>
    </div>
  )
}
