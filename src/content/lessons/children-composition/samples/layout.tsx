import { useState, type ReactNode } from 'react'

export function Layout({ menu, children }: { menu: ReactNode; children: ReactNode }) {
  const [open, setOpen] = useState(true)
  return (
    <>
      <button aria-expanded={open} onClick={() => setOpen(!open)}>Menu</button>
      <nav hidden={!open}>{menu}</nav>
      <main>{children}</main>
    </>
  )
}

const Greeting = ({ name }: { name: string }) => <h1>Hello, {name}</h1>
const Account = ({ name }: { name: string }) => <a href="/account">{name}’s account</a>

export function App() {
  const name = 'Ada'
  return (
    <Layout menu={<Account name={name} />}>
      <Greeting name={name} />
    </Layout>
  )
}
