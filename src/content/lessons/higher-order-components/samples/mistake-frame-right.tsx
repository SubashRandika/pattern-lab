import type { ReactNode } from 'react'

function Frame({ title, children }: { title: string; children: ReactNode }) {
  return <section><h3>{title}</h3>{children}</section>
}

function Hours({ until }: { until: string }) {
  return <p>Open until {until}</p>
}

export function InfoPage() {
  return <Frame title="Opening hours"><Hours until="18:00" /></Frame>
}
