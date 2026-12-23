'use client'

export function StayPrice({ price }: { price: { text(): string } }) {
  return <p>{price.text()}</p>
}
