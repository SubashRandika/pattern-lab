// features/boats/price.ts
export type BoatKind = 'kayak' | 'sailing'

const hourly: Record<BoatKind, number> = { kayak: 12, sailing: 40 }

export const boatKinds = Object.keys(hourly) as BoatKind[]
export const priceOf = (kind: BoatKind, hours: number) => hourly[kind] * hours
