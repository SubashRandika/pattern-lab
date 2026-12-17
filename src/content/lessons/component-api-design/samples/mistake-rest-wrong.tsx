import type { ComponentProps } from 'react'

type TextFieldProps = ComponentProps<'div'> & { label: string; name?: string; required?: boolean }

export function TextField({ label, ...rest }: TextFieldProps) {
  return (
    <div className="field" {...rest}>
      <label>{label} <input /></label>
    </div>
  )
}
