// shared/utils.ts
export const euros = (amount: number) => `€${amount.toFixed(2)}`

export const depositFor = (price: number) => Math.max(20, price / 2)

export const skipperRate = 20

export const isBoatFree = (bookedHours: number[], hour: number) =>
  !bookedHours.includes(hour)
