'use client'

type Props = { cents: number; format: (cents: number) => string }

export function PriceTag({ cents, format }: Props) {
  return <button onClick={() => navigator.clipboard.writeText(format(cents))}>Copy {format(cents)}</button>
}
