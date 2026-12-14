import type { ReactNode } from 'react'

export function Page({ name }: { name: string }) {
  return (
    <Sidebar>
      <Profile name={name} />
    </Sidebar>
  )
}

function Sidebar({ children }: { children: ReactNode }) {
  return <aside>{children}</aside>
}

function Profile({ name }: { name: string }) {
  return <p>Signed in as {name}</p>
}
