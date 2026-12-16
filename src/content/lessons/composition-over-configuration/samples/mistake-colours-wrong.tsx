import type { ReactNode } from 'react'

const GreenBadge = ({ children }: { children: ReactNode }) => <span className="badge green">{children}</span>
const RedBadge = ({ children }: { children: ReactNode }) => <span className="badge red">{children}</span>
const GreyBadge = ({ children }: { children: ReactNode }) => <span className="badge grey">{children}</span>

export function OrderStatus({ status }: { status: 'paid' | 'late' | 'draft' }) {
  if (status === 'paid') return <GreenBadge>Paid</GreenBadge>
  if (status === 'late') return <RedBadge>Late</RedBadge>
  return <GreyBadge>Draft</GreyBadge>
}
