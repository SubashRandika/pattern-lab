import type { ComponentProps } from 'react'

const tones = { plain: 'tone-plain', danger: 'tone-danger' }
type Props = ComponentProps<'button'> & { tone?: keyof typeof tones; isWide?: boolean }

export function Button({ tone = 'plain', isWide, ...rest }: Props) {
  const look = `button ${tones[tone]} ${isWide ? 'wide' : ''}`
  return <button type="button" {...rest} className={look} />
}
