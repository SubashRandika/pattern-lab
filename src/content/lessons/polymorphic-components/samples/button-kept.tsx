import type { ElementType, ReactNode } from 'react'

type ButtonProps = { as?: ElementType; tone?: 'loud' | 'quiet'; className?: string; children: ReactNode; [other: string]: unknown }

export function Button({ as: Tag = 'button', tone = 'quiet', className = '', ...rest }: ButtonProps) {
  return (
    <Tag
      type={Tag === 'button' ? 'button' : undefined}
      {...rest}
      className={`button ${tone} ${className}`}
    />
  )
}

export function Search() {
  return (
    <form onSubmit={(event) => { event.preventDefault(); console.log('Searching') }}>
      <input aria-label="Artist" />
      <Button className="wide" type="submit">Search</Button>
      <Button onClick={() => console.log('Today')}>Only today</Button>
    </form>
  )
}
