import type { ReactNode } from 'react'

type HeaderProps = { title: string; aboveTitle?: ReactNode; beforeTitle?: ReactNode; afterTitle?: ReactNode; belowTitle?: ReactNode }

function Header({ title, aboveTitle, beforeTitle, afterTitle, belowTitle }: HeaderProps) {
  return <header>{aboveTitle}<div>{beforeTitle}<h1>{title}</h1>{afterTitle}</div>{belowTitle}</header>
}

export function BookHeader() {
  return <Header title="Dune" aboveTitle={<a href="/books">All books</a>} afterTitle={<button>Reserve</button>} belowTitle={<p>Frank Herbert</p>} />
}
