import { createContext, use } from 'react'

const NameContext = createContext('')

export function Page({ name }: { name: string }) {
  return (
    <NameContext value={name}>
      <Sidebar />
    </NameContext>
  )
}

function Sidebar() {
  return <aside><Profile /></aside>
}

function Profile() {
  return <p>Signed in as {use(NameContext)}</p>
}
