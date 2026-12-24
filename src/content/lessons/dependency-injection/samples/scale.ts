/** What a part of the app may expect from a scale. */
export type Scale = {
  /** Tells the weight, now and after every change.
      Returns a function that stops. */
  listen: (show: (grams: number) => void) => () => void
}
