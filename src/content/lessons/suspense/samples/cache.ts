const promises = new Map<string, Promise<unknown>>()

/** One promise for each key, made the first time it is asked for. React gets the same one at every render. */
export function once<T>(key: string, load: () => Promise<T>): Promise<T> {
  let promise = promises.get(key) as Promise<T> | undefined
  if (!promise) {
    promise = load()
    promises.set(key, promise)
  }
  return promise
}
