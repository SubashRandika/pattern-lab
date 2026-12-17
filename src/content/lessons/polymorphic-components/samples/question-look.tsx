import type { ComponentProps, ElementType, ReactNode } from 'react'

type ChipProps<T extends ElementType> = { as: T } & Omit<ComponentProps<T>, 'as' | 'className'>

export function Chip<T extends ElementType>({ as, ...rest }: ChipProps<T>) {
  const Tag: ElementType = as
  return <Tag className="chip" {...rest} />
}

function DateLink({ day, children }: { day: string; children: ReactNode }) {
  const address = `/programme/${day}`
  return <a href={address}>{children}</a>
}

export const Friday = () => <Chip as={DateLink} day="2027-01-08">Friday</Chip>
