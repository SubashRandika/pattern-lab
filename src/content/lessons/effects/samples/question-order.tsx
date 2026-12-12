import { useEffect } from 'react'

export function Room({ name, log }: { name: string; log: (what: string) => void }) {
  useEffect(() => {
    log(`enter ${name}`)
    return () => log(`leave ${name}`)
  }, [name, log])
  return <h2>{name}</h2>
}
