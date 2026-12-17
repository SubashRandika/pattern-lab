import { useState, type ComponentProps, type ElementType } from 'react'

type Own = { tone?: 'loud' | 'quiet' }
type ButtonProps<T extends ElementType> = Own & { as?: T } & Omit<ComponentProps<T>, keyof Own | 'as'>

const look = (tone: string) => ({
  fontSize: 16, color: 'inherit', background: 'none', textDecoration: 'none',
  padding: '4px 12px', border: '2px solid', borderRadius: 6, fontWeight: tone === 'loud' ? 700 : 400,
})

export function Button<T extends ElementType = 'button'>({ as, tone = 'quiet', ...rest }: ButtonProps<T>) {
  const Tag: ElementType = as ?? 'button'
  return <Tag type={Tag === 'button' ? 'button' : undefined} style={look(tone)} {...rest} />
}

/** Stands in for the link of your router. */
function Link({ to, ...rest }: ComponentProps<'a'> & { to: string }) {
  return <a href={`#${to}`} {...rest} />
}

export function App() {
  const [soldOut, setSoldOut] = useState(false)
  return (
    <>
      <p>Friday: The Blue Notes</p>
      {soldOut
        ? <Button disabled>Sold out</Button>
        : <Button as={Link} to="/concerts/12" tone="loud">Tickets</Button>}
      <p><label><input type="checkbox" onChange={() => setSoldOut(!soldOut)} /> Sold out</label></p>
    </>
  )
}
