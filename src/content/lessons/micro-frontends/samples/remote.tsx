'use client'
import { useEffect, useEffectEvent, useRef, useState } from 'react'
import type { Mounted, Part } from './contract'

type RemoteProps<Props> = { name: string; url: string; props: Props }

export function Remote<Props>({ name, url, props }: RemoteProps<Props>) {
  const box = useRef<HTMLDivElement>(null)
  const mounted = useRef<Mounted<Props>>(null)
  const [failed, setFailed] = useState(false)
  const fail = () => setFailed(true)

  const start = useEffectEvent((part: Part<Props>) => {
    mounted.current = part.mount(box.current!, props, fail)
  })

  useEffect(() => {
    if (failed) return
    let left = false
    import(/* webpackIgnore: true */ url)
      .then((part: Part<Props>) => { if (!left) start(part) })
      .catch(() => { if (!left) setFailed(true) })
    return () => {
      left = true
      mounted.current?.unmount()
      mounted.current = null
    }
  }, [url, failed])

  useEffect(() => { mounted.current?.update(props) }, [props])

  if (!failed) return <div ref={box} />
  return (
    <p role="alert">
      {name}: not available at the moment.{' '}
      <button onClick={() => setFailed(false)}>Try again</button>
    </p>
  )
}
