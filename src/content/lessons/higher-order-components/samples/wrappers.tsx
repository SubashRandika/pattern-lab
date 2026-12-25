import { use, useSyncExternalStore, type ComponentType } from 'react'
import { CustomerContext, dayPrice, stockOf, watchStock } from './shop'
import type { Id, Member, Price, Stock } from './shop'

export function withCustomer<P>(Inner: ComponentType<P & Member>) {
  return function WithCustomer(props: P) {
    return <Inner {...props} member={use(CustomerContext)} />
  }
}

export function withPrice<P extends Id>(Inner: ComponentType<P & Price>) {
  return function WithPrice(props: P) {
    return <Inner {...props} price={dayPrice(props.id)} />
  }
}

export function withStock<P extends Id>(Inner: ComponentType<P & Stock>) {
  return function WithStock(props: P) {
    const record = useSyncExternalStore(watchStock, () => stockOf(props.id))
    return <Inner {...props} {...record} />
  }
}
