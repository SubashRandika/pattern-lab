import type { ComponentProps } from 'react'

type Props = ComponentProps<'button'> & {
  isPrimary?: boolean; isSmall?: boolean; isDanger?: boolean; isQuiet?: boolean
}

export function Button({ isPrimary, isSmall, isDanger, isQuiet, ...rest }: Props) {
  let look = 'button tone-plain'
  if (isDanger) look = 'button tone-danger'
  if (isPrimary) look = 'button tone-main'
  if (isQuiet && !isPrimary) look = 'button tone-quiet'
  look += isSmall ? ' size-small' : ' size-medium'
  return <button type="button" className={look} {...rest} />
}

export const Page = () => <Button isPrimary isDanger>Stop machine 4</Button>
