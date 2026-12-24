import type { ComponentProps } from 'react'

const tones = { plain: 'tone-plain', main: 'tone-main', danger: 'tone-danger' }

type Props = ComponentProps<'button'> & { tone?: 'plain' | 'main' | 'danger' }

export function Button({ tone = 'plain', ...rest }: Props) {
  return <button type="button" className={`button ${tones[tone]}`} {...rest} />
}

export const Page = () => <Button tone="danger">Stop machine 4</Button>
