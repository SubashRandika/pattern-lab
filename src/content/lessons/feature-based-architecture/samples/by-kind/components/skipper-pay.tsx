// components/skipper-pay.tsx
import { hourly } from '../constants/prices'
import { euros } from '../utils/price'

export function SkipperPay({ hours }: { hours: number }) {
  // A skipper earns half of what the boat costs.
  return <p>You earned {euros(hours * hourly.sailing * 0.5)}</p>
}
