import type { ReactNode } from 'react'

function Badge({ tone, children }: { tone: 'green' | 'red' | 'grey'; children: ReactNode }) {
  return <span className={`badge ${tone}`}>{children}</span>
}

const looks = { paid: ['green', 'Paid'], late: ['red', 'Late'], draft: ['grey', 'Draft'] } as const

export function OrderStatus({ status }: { status: keyof typeof looks }) {
  const [tone, label] = looks[status]
  return <Badge tone={tone}>{label}</Badge>
}
