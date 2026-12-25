type Props = { weight: number; perGram: number }

export function Postage({ weight, perGram }: Props) {
  const cost = weight * perGram
  return <p>Postage: €{cost.toFixed(2)}</p>
}

Postage.defaultProps = { perGram: 0.1 }
