import { useCallback, useState } from 'react'

/** Whether one element is in view. The ref callback starts the watcher, and its cleanup stops it. */
export function useInView<T extends Element>() {
  const [inView, setInView] = useState(false)

  const watch = useCallback((element: T | null) => {
    if (!element) return
    const observer = new IntersectionObserver(([entry]) => setInView(entry!.isIntersecting))
    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  return [watch, inView] as const
}

/** The diagram of the hive moves only while someone can see it. */
export function HiveDiagram() {
  const [watch, inView] = useInView<HTMLElement>()
  return <figure ref={watch} data-moving={inView}>The waggle dance, step by step</figure>
}
