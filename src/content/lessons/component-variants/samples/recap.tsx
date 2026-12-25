import type { ComponentProps } from 'react'

const tones = { plain: 'tone-plain', main: 'tone-main', danger: 'tone-danger' }
const sizes = { medium: 'size-medium', small: 'size-small' }

type Props = ComponentProps<'button'> & {
  tone?: keyof typeof tones
  size?: keyof typeof sizes
}

export function Button({ tone = 'plain', size = 'medium', className, ...rest }: Props) {
  const look = ['button', tones[tone], sizes[size], className]
    .filter(Boolean).join(' ')
  return <button type="button" {...rest} className={look} />
}
