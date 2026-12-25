import { createContext, use, useEffect, useState, type ComponentType } from 'react'

/** What the storeroom knows. Its price is what a new costume costs. */
export type Stock = { left: number; price: number }
export type Shop = {
  /** Tells the record of a costume, now and after each change. Returns a function that ends it. */
  watch: (id: string, tell: (record: Stock) => void) => () => void
}
export const ShopContext = createContext<Shop>({ watch: () => () => {} })

export function useStock(id: string): number {
  const shop = use(ShopContext)
  const [left, setLeft] = useState(0)
  useEffect(() => shop.watch(id, (record) => setLeft(record.left)), [shop, id])
  return left
}

export function withStock<P extends { id: string }>(Inner: ComponentType<P & { left: number }>): ComponentType<P> {
  return function WithStock({ className, ...rest }: P & { className?: string }) {
    const props = rest as unknown as P
    if (className) console.log(className)
    return <Inner {...props} left={useStock(props.id)} />
  }
}
