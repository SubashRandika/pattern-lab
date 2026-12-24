// utils/price.ts
import { hourly } from '../constants/prices'
import type { BoatKind } from '../types/boat'

export const priceOf = (kind: BoatKind, hours: number) => hourly[kind] * hours
export const euros = (amount: number) => `€${amount.toFixed(2)}`
