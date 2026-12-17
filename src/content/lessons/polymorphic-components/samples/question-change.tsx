import { useState, type ComponentProps } from 'react'

type BoxProps = ComponentProps<'div'> & { as?: 'div' | 'section' }
const Box = ({ as: Tag = 'div', ...rest }: BoxProps) => <Tag {...rest} />

export function Review() {
  const [wide, setWide] = useState(false)
  return (
    <>
      <Box as={wide ? 'section' : 'div'}><input aria-label="Your review" /></Box>
      <button onClick={() => setWide(!wide)}>Wide</button>
    </>
  )
}
