'use client'
import { useEffect, useRef, useState, type ReactNode } from 'react'

/** Words or a table that scroll by themselves. It takes the focus only while there is something to scroll, so that the keyboard reaches all of it, without a stop elsewhere. */
export function ScrollArea({ label, className, children }: { label: string; className: string; children: ReactNode }) {
  const box = useRef<HTMLDivElement>(null)
  const [scrolls, setScrolls] = useState(false)

  useEffect(() => {
    const area = box.current!
    const observer = new ResizeObserver(() => setScrolls(area.scrollWidth > area.clientWidth || area.scrollHeight > area.clientHeight))
    for (const element of [area, ...area.children]) observer.observe(element)
    return () => observer.disconnect()
  }, [])

  return <div ref={box} className={className} {...(scrolls && { tabIndex: 0, role: 'group', 'aria-label': label })}>{children}</div>
}
