import { Row } from './row'

export type Loan = { name: string; days: number }

function longestLoans(loans: Loan[]) {
  const longest = loans.toSorted((a, b) => b.days - a.days).slice(0, 3)
  return <ol>{longest.map((loan) => <li key={loan.name}>{loan.name}: {loan.days} days</li>)}</ol>
}

export function Book({ loans }: { loans: Loan[] }) {
  return <Row title="Dune" details={longestLoans(loans)} />
}
