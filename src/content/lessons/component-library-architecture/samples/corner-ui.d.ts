// The apps import the package by its name. The tests build it, and put it
// in place.
declare module '@corner/ui' {
  export const DoseCounter: typeof import('./ui/src/dose-counter').DoseCounter
  export const PickupField: typeof import('./ui/src/pickup-field').PickupField
  export const PriceTag: typeof import('./ui/src/price-tag').PriceTag
  export const StockChart: typeof import('./ui/src/stock-chart').StockChart
}
declare module '@corner/ui/region' {
  export const RegionProvider: typeof import('./ui/src/region').RegionProvider
}
