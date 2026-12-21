export type Currency = 'EUR' | 'GBP'

/** 500 cells: A1 to E100. */
export const ids = Array.from({ length: 500 }, (_, i) => `${'ABCDE'[i % 5]}${Math.floor(i / 5) + 1}`)

export const format = (amount: number, currency: Currency) => new Intl.NumberFormat('en-GB', { style: 'currency', currency }).format(amount)
