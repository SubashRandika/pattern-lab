import type { ComponentProps } from 'react'

const sizes = { medium: 'size-medium', small: 'size-small', symbol: 'size-symbol' }

type Size =
  | { size?: 'medium' | 'small'; label?: never }
  | { size: 'symbol'; label: string }

type Props = Omit<ComponentProps<'button'>, 'aria-label'> & Size

export function Button({ size = 'medium', label, className, ...rest }: Props) {
  const look = ['button', sizes[size], className].filter(Boolean).join(' ')
  return <button type="button" {...rest} aria-label={label} className={look} />
}

export const Page = () => <Button size="symbol" label="Stop machine 4">■</Button>
