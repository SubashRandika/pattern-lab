import type { ComponentProps, ElementType } from 'react'

type ChipProps = { as?: ElementType; strong?: boolean } & ComponentProps<'a'>

export function Chip({ as: Tag = 'span', strong = false, ...rest }: ChipProps) {
  return <Tag className={strong ? 'chip strong' : 'chip'} {...rest} />
}

export const Genre = () => <Chip as="a" href="/jazz" strong>Jazz</Chip>
