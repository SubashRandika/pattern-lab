import type { ComponentProps } from 'react'

type Props = ComponentProps<'button'> & { isPrimary?: boolean; isSmall?: boolean }

export function Button({ isPrimary, isSmall, ...rest }: Props) {
  let look = isPrimary ? 'button tone-main' : 'button tone-plain'
  look += isSmall ? ' size-small' : ' size-medium'
  return <button type="button" className={look} {...rest} />
}

export const Page = () => <Button isPrimary>Start machine 4</Button>
