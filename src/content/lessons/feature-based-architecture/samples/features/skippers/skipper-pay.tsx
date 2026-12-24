// features/skippers/skipper-pay.tsx
import { euros } from '../../shared/money'

const hourlyPay = 20

export function SkipperPay({ hours }: { hours: number }) {
  return <p>You earned {euros(hours * hourlyPay)}</p>
}
