import { useCallback } from 'react'

export function Figures() {
  const watch = useCallback((list: HTMLUListElement | null) => {
    if (!list) return
    const observer = new IntersectionObserver((entries) => {
      console.log(entries.map((entry) => `${entry.target.id} ${entry.isIntersecting}`).join(', '))
    })
    for (const item of list.children) observer.observe(item)
    return () => observer.disconnect()
  }, [])

  return (
    <ul ref={watch} style={{ marginTop: '200vh' }}>
      <li id="hive">The hive</li>
      <li id="comb">The comb</li>
    </ul>
  )
}
