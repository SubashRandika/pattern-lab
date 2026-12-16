import { Children, isValidElement, type ReactNode } from 'react'

export const RowStart = ({ children }: { children: ReactNode }) => <div className="row-start">{children}</div>
export const RowEnd = ({ children }: { children: ReactNode }) => <div className="row-end">{children}</div>

export function Row({ title, children }: { title: string; children: ReactNode }) {
  const find = (type: unknown) => Children.toArray(children).find((part) => isValidElement(part) && part.type === type)
  return <li className="row">{find(RowStart)}<div className="row-main">{title}</div>{find(RowEnd)}</li>
}

const Stock = ({ left }: { left: number }) => <RowEnd>{left} left</RowEnd>

export function Book() {
  return <Row title="Dune"><RowStart>📕</RowStart><Stock left={3} /></Row>
}
