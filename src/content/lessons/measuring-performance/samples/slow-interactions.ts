/** Reports every click, key press or tap that took longer than the limit to show its result. */
export function watchSlowInteractions(report: (name: string, ms: number) => void, limit = 200) {
  const observer = new PerformanceObserver((list) => {
    for (const entry of list.getEntries()) {
      if (entry.duration > limit) report(entry.name, entry.duration)
    }
  })
  observer.observe({ type: 'event', durationThreshold: 16, buffered: true } as PerformanceObserverInit)
  return () => observer.disconnect()
}
