import type { ComponentProps } from 'react'
import { buttonClass, type Look } from './button-class'

type Props = ComponentProps<'button'> & Look

export function Button({ tone, size, className, ...rest }: Props) {
  const look = buttonClass({ tone, size, className })
  return <button type="button" {...rest} className={look} />
}
