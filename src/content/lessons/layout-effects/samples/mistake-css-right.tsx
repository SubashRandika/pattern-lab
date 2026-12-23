import { useInsertionEffect, useLayoutEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'

export function BigLetters({ children }: { children: ReactNode }) {
  useInsertionEffect(() => {
    const style = document.createElement('style')
    style.textContent = '.big { font-size: 40px }'
    document.head.append(style)
    return () => style.remove()
  }, [])
  return <div className="big">{children}</div>
}

export function Sign({ text }: { text: string }) {
  const sign = useRef<HTMLElement>(null)
  const [width, setWidth] = useState(0)
  useLayoutEffect(() => setWidth(sign.current!.offsetWidth), [text])
  return (
    <p>
      <strong ref={sign}>{text}</strong> <output>{width} pixels</output>
    </p>
  )
}
