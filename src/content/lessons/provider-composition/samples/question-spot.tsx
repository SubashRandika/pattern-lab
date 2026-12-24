import { createContext, type ReactNode } from 'react'

export const TeacherContext = createContext<string | null>(null)
type Props = { teacher: string | null; children: ReactNode }

export function TeacherProvider({ teacher, children }: Props) {
  const name = teacher?.trim() ?? null
  if (!name) return children
  return <TeacherContext value={name}>{children}</TeacherContext>
}
