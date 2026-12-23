import { useImperativeHandle, useRef, useState, type Ref } from 'react'

function Bags({ ref }: { ref?: Ref<{ count: () => number }> }) {
  const [bags, setBags] = useState(0)
  useImperativeHandle(ref, () => ({ count: () => bags }), [])
  return <button onClick={() => setBags(bags + 1)}>{bags} bags</button>
}

export function Locker() {
  const bags = useRef<{ count: () => number }>(null)
  return (
    <>
      <Bags ref={bags} />
      <button onClick={() => console.log(bags.current?.count())}>Pay</button>
    </>
  )
}
