import type { ReactNode } from 'react'

type Actions = { onOpen: () => void; onDelete: () => void }

const Card = ({ onOpen, children }: { onOpen: () => void; children: ReactNode }) => (
  <button onClick={onOpen}>{children}</button>
)

export const Project = ({ onOpen, onDelete }: Actions) => (
  <Card onOpen={onOpen}>
    Website <button onClick={onDelete}>Delete</button>
  </Card>
)
