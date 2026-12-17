import type { ComponentProps, ElementType } from 'react'

type Own = { tone?: 'loud' | 'quiet' }
type ButtonProps<T extends ElementType> = Own & { as?: T } & Omit<ComponentProps<T>, keyof Own | 'as'>

export function Button<T extends ElementType = 'button'>({ as, tone = 'quiet', ...rest }: ButtonProps<T>) {
  const Tag: ElementType = as ?? 'button'
  return <Tag className={`button ${tone}`} {...rest} />
}

export function App() {
  return (
    <>
      <Button onClick={() => console.log('Saved')}>Remember</Button>
      <Button as="a" href="#tickets" tone="loud">Tickets</Button>
    </>
  )
}
