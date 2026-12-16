import type { ReactNode } from 'react'

export const Row = ({ children }: { children: ReactNode }) => <li className="row">{children}</li>

export function Book() {
  return (
    <Row>
      <div className="row-start">📕</div>
      <div className="row-main">Dune</div>
      <div className="row-end">3 left</div>
    </Row>
  )
}

export function Member() {
  return (
    <Row>
      <div className="row-start">👩</div>
      <div className="row-main">Ada</div>
      <button>Message</button>
    </Row>
  )
}
