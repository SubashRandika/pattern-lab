import { useLayoutEffect, useRef, useState } from 'react'

export function SignWidth({ text }: { text: string }) {
  const sign = useRef<HTMLElement>(null)
  const [size, setSize] = useState({ width: 0 })

  useLayoutEffect(() => {
    setSize({ width: sign.current!.offsetWidth })
  })

  return (
    <p>
      <strong ref={sign}>{text}</strong> needs a board of {size.width} pixels.
    </p>
  )
}
