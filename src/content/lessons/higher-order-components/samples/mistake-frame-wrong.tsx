import type { ComponentType } from 'react'

function withFrame<P extends object>(Inner: ComponentType<P>, title: string) {
  return function WithFrame(props: P) {
    return <section><h3>{title}</h3><Inner {...props} /></section>
  }
}

function Hours({ until }: { until: string }) {
  return <p>Open until {until}</p>
}

const HoursInFrame = withFrame(Hours, 'Opening hours')

export function InfoPage() {
  return <HoursInFrame until="18:00" />
}
