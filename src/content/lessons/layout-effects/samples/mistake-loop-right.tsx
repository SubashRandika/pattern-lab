import { useLayoutEffect, useRef, useState } from 'react'

export function SignWidth({ text }: { text: string }) {
  const sign = useRef<HTMLElement>(null)
  const [width, setWidth] = useState(0)

  useLayoutEffect(() => {
    setWidth(sign.current!.offsetWidth)
  }, [text])

  return (
    <p>
      <strong ref={sign}>{text}</strong> needs a board of {width} pixels.
    </p>
  )
}
