// src/price-tag.tsx
'use client'
import { useRegion } from './region.js'

const currency = { germany: 'EUR', switzerland: 'CHF' }

export function PriceTag({ amount }: { amount: number }) {
  return <b>{`${amount.toFixed(2)} ${currency[useRegion()]}`}</b>
}
