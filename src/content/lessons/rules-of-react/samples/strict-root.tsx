import { StrictMode } from 'react'
import { OrderList } from './list-pure'
import { orders } from './orders'

export function Root() {
  return (
    <StrictMode>
      <OrderList orders={orders} />
    </StrictMode>
  )
}
