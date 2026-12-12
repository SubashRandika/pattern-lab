import { useMemo } from 'react'

export function Price({ net, tax }: { net: number; tax: number }) {
  const gross = useMemo(() => net + tax, [net, tax])
  return <p>{gross} euros</p>
}
