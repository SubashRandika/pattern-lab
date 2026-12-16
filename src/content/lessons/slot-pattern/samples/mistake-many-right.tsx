import type { ReactNode } from 'react'

const Header = ({ children }: { children: ReactNode }) => <header className="page-header">{children}</header>

export function BookHeader() {
  return (
    <Header>
      <a href="/books">All books</a>
      <h1>Dune</h1>
      <button>Reserve</button>
      <p>Frank Herbert</p>
    </Header>
  )
}
