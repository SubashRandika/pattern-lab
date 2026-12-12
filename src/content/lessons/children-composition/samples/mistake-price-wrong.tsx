import type { ReactNode } from 'react'

export function Price({ children }: { children: ReactNode }) {
  return <b>€{Number(children).toFixed(2)}</b>
}

export const prices = <><Price>12.5</Price> <Price>12.5 each</Price></>
