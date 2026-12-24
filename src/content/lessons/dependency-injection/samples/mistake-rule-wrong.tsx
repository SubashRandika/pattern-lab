type Props = {
  grams: number
  priceOf: (grams: number, perKilo: number) => number
}

export function Price({ grams, priceOf }: Props) {
  return <p>€{priceOf(grams, 24).toFixed(2)}</p>
}
