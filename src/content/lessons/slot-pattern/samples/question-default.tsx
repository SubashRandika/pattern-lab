import type { ReactNode } from 'react'

function Row({ title, end = '›' }: { title: string; end?: ReactNode }) {
  return <li>{title} {end}</li>
}

export function Settings({ fine }: { fine?: number }) {
  return (
    <ul>
      <Row title="Opening hours" />
      <Row title="Fines" end={fine} />
      <Row title="Version" end={null} />
    </ul>
  )
}
