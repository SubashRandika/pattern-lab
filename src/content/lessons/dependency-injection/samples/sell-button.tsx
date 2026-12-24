type Sale = { cheese: string; at: number }
type Props = {
  cheese: string
  onSell: (sale: Sale) => void
  /** A test hands over a clock that stands still. */
  now?: () => number
}

export function SellButton({ cheese, onSell, now = Date.now }: Props) {
  return (
    <button onClick={() => onSell({ cheese, at: now() })}>
      Sell {cheese}
    </button>
  )
}
