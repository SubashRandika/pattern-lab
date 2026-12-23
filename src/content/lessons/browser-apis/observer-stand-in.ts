/** A stand-in for IntersectionObserver in jsdom, which has none. The test decides what is in view. */
export function installObservers({ reportOnObserve = false } = {}) {
  const made: StandIn[] = []
  let observed = 0

  class StandIn {
    watching = new Set<Element>()
    constructor(private callback: IntersectionObserverCallback) { made.push(this) }
    observe(element: Element) {
      observed += 1
      this.watching.add(element)
      // A browser reports each element it begins to watch once, soon after.
      if (reportOnObserve) setTimeout(() => { if (this.watching.has(element)) this.report(element, true) })
    }
    unobserve(element: Element) { this.watching.delete(element) }
    disconnect() { this.watching.clear() }
    takeRecords() { return [] }
    report(element: Element, inView: boolean) {
      this.callback([{ target: element, isIntersecting: inView } as IntersectionObserverEntry], this as unknown as IntersectionObserver)
    }
  }

  const real = window.IntersectionObserver
  window.IntersectionObserver = StandIn as unknown as typeof IntersectionObserver
  return {
    made,
    observed: () => observed,
    watched: () => made.reduce((count, observer) => count + observer.watching.size, 0),
    /** Reports an element in view, or out of it, to every observer that watches it. */
    report: (element: Element, inView = true) => made.filter((observer) => observer.watching.has(element)).forEach((observer) => observer.report(element, inView)),
    restore: () => { window.IntersectionObserver = real },
  }
}
