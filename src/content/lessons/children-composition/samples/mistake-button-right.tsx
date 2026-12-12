import type { ReactNode } from 'react'

type Actions = { onOpen: () => void; onDelete: () => void }

const Card = ({ children }: { children: ReactNode }) => <section>{children}</section>

export const Project = ({ onOpen, onDelete }: Actions) => (
  <Card>
    <button onClick={onOpen}>Website</button>
    <button onClick={onDelete}>Delete</button>
  </Card>
)
