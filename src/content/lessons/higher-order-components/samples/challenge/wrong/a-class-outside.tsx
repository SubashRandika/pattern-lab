import { Component, createContext, use, useEffect, useState, type ComponentType, type ReactNode } from 'react'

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

function Bridge({ id, children }: { id: string; children: (left: number) => ReactNode }) {
  return children(useStock(id))
}

export function withStock<P extends { id: string }>(Inner: ComponentType<P & { left: number }>): ComponentType<P> {
  return class WithStock extends Component<P> {
    render() {
      return <Bridge id={this.props.id}>{(left) => <Inner {...this.props} left={left} />}</Bridge>
    }
  }
}
