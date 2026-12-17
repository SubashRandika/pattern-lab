import NextLink from 'next/link'
import { Slot } from 'radix-ui'
import type { ComponentProps } from 'react'

type ButtonProps = ComponentProps<'button'> & { tone?: 'loud' | 'quiet'; asChild?: boolean }

export function Button({ asChild = false, tone = 'quiet', ...rest }: ButtonProps) {
  const Tag = asChild ? Slot.Root : 'button'
  return <Tag className={`button ${tone}`} {...rest} />
}

export function Concert() {
  return (
    <li>
      Friday: The Blue Notes
      <Button asChild tone="loud">
        <NextLink href="/concerts/12" className="wide">Tickets</NextLink>
      </Button>
      <Button>Remember</Button>
    </li>
  )
}
