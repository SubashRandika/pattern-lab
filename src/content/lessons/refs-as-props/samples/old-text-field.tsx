import { forwardRef, type ComponentPropsWithoutRef } from 'react'

type OldTextFieldProps = ComponentPropsWithoutRef<'input'> & { label: string }

/** The field as it was written before React 19. */
export const OldTextField = forwardRef<HTMLInputElement, OldTextFieldProps>(({ label, ...rest }, ref) => (
  <label>{label} <input ref={ref} {...rest} /></label>
))

OldTextField.displayName = 'OldTextField'
