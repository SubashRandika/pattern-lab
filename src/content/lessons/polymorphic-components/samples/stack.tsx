import type { ComponentProps } from 'react'

type StackProps = ComponentProps<'div'> & { as?: 'div' | 'section' | 'nav' | 'header' | 'footer'; gap?: number }

/** Puts its children below each other. What they mean is up to the page. */
export function Stack({ as: Tag = 'div', gap = 8, ...rest }: StackProps) {
  return <Tag style={{ display: 'grid', gap }} {...rest} />
}

export function Menu() {
  return (
    <Stack as="nav" aria-label="Programme">
      <a href="/concerts">Concerts</a>
      <a href="/talks">Talks</a>
    </Stack>
  )
}
