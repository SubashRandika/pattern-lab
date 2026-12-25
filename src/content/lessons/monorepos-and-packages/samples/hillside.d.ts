// In a repository, npm makes these names work. The tests build one.
declare module '@hillside/wine' {
  export type Bottle = import('./packages/wine/src/price').Bottle
  export const priceOf: typeof import('./packages/wine/src/price').priceOf
}
declare module 'tiny-dates' {
  export function weekday(day: Date): string
}
