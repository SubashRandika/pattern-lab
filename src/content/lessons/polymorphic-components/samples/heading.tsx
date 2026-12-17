import type { ComponentProps } from 'react'

type HeadingProps = ComponentProps<'h2'> & {
  /** The place in the outline of the page. Screen readers use it to move around. */
  as: 'h1' | 'h2' | 'h3' | 'h4'
  /** How large it looks. */
  size?: 'large' | 'medium' | 'small'
}

export function Heading({ as: Tag, size = 'medium', ...rest }: HeadingProps) {
  return <Tag className={`heading ${size}`} {...rest} />
}

export function Programme() {
  return (
    <main>
      <Heading as="h1" size="large">This week</Heading>
      <Heading as="h2">The Blue Notes</Heading>
      <aside>
        <Heading as="h2" size="small">Getting here</Heading>
      </aside>
    </main>
  )
}
