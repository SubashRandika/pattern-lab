import { Component, createContext, type ComponentType } from 'react'

/** What the storeroom knows. Its price is what a new costume costs. */
export type Stock = { left: number; price: number }
export type Shop = {
  /** Tells the record of a costume, now and after each change. Returns a function that ends it. */
  watch: (id: string, tell: (record: Stock) => void) => () => void
}
export const ShopContext = createContext<Shop>({ watch: () => () => {} })

/** For new parts. */
export function useStock(id: string): number {
  // Your turn. How many are left of this costume?
  console.log(`useStock does not know ${id} yet`)
  return 0
}

/** Forty old parts use this wrapper. They must go on working. */
export function withStock<P extends { id: string }>(Inner: ComponentType<P & { left: number }>): ComponentType<P> {
  return class WithStock extends Component<P, Stock> {
    static contextType = ShopContext
    declare context: Shop
    state = { left: 0, price: 0 }
    stop = () => {}

    start() {
      this.stop = this.context.watch(this.props.id, (record) => this.setState(record))
    }

    componentDidMount() {
      this.start()
    }

    componentDidUpdate(before: P) {
      if (before.id === this.props.id) return
      this.stop()
      this.start()
    }

    componentWillUnmount() {
      this.stop()
    }

    render() {
      return <Inner {...this.props} {...this.state} />
    }
  }
}
