import { useState, type ComponentType } from 'react'

export type Parts = {
  VanMap: ComponentType<{ id: string }>
  Suggestions: ComponentType<{ id: string }>
  /** Sends an error to the team, with the components it happened in. */
  report: (error: Error, where: string) => void
}

export function createParcelPage(parts: Parts) {
  const { VanMap, Suggestions } = parts

  return function ParcelPage() {
    const [id, setId] = useState('PX-1042')
    return (
      <>
        <nav>
          {['PX-1042', 'PX-2210'].map((p) => <button key={p} onClick={() => setId(p)}>{p}</button>)}
        </nav>
        <h1>Parcel {id}</h1>
        <p>Out for delivery, 14:00–16:00</p>
        <VanMap id={id} />
        <Suggestions id={id} />
      </>
    )
  }
}
