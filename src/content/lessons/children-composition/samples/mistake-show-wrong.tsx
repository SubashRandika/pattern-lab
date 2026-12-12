import type { ReactNode } from 'react'

type User = { name: string } | null

const Show = ({ when, children }: { when: boolean; children: ReactNode }) => (when ? children : null)

export function Welcome({ user }: { user: User }) {
  return (
    <Show when={user !== null}>
      <p>Hello, {user!.name}</p>
    </Show>
  )
}
