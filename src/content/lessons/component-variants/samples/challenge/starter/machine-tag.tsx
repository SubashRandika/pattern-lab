import type { ComponentProps } from 'react'

type Props = ComponentProps<'span'> & {
  isWashing?: boolean
  isBroken?: boolean
  isSmall?: boolean
}

export function MachineTag({ isWashing, isBroken, isSmall, children, ...rest }: Props) {
  let look = 'tag state-free'
  if (isBroken) look = 'tag state-broken'
  if (isWashing) look = 'tag state-washing'
  look += isSmall ? ' size-small' : ' size-medium'
  return <span className={look} {...rest}>{children}</span>
}
