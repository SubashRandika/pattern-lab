import { StayPrice } from './stay-price'

class Money {
  constructor(readonly cents: number) {}
  text() {
    return `€${(this.cents / 100).toFixed(2)}`
  }
}

export default function StayPage() {
  return <StayPrice price={new Money(2850)} />
}
