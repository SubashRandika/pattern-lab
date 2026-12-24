// features/skippers/skipper-day.tsx
import { euros } from '../../shared/money'
import { priceOf } from '../boats'
import { depositFor } from '../bookings/deposit'
import { SkipperPay } from './skipper-pay'

export function SkipperDay({ hours }: { hours: number }) {
  const price = priceOf('sailing', hours)
  return (
    <section>
      <SkipperPay hours={hours} />
      <p>Collect {euros(price - depositFor(price))} at the pier</p>
    </section>
  )
}
