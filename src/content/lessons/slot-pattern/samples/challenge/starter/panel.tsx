import { Children, isValidElement, type ReactNode } from 'react'

type Part = { children: ReactNode }
export const PanelActions = ({ children }: Part) => <div>{children}</div>
export const PanelHelp = ({ children }: Part) => <div>{children}</div>
export const PanelFooter = ({ children }: Part) => <footer>{children}</footer>

export function Panel({ title, children }: { title: string; children: ReactNode }) {
  const parts = Children.toArray(children)
  const find = (type: unknown) => parts.find((part) => isValidElement(part) && part.type === type)
  const named = [find(PanelActions), find(PanelHelp), find(PanelFooter)]
  return (
    <section aria-label={title}>
      <h2>{title}</h2>
      {named[0]}
      {named[1]}
      {parts.filter((part) => !named.includes(part))}
      {named[2]}
    </section>
  )
}
