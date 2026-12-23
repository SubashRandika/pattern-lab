import { useImperativeHandle, useRef, useState, type Ref } from 'react'

type BagHandle = { weight: () => number; empty: () => void }

function BagList({ ref }: { ref?: Ref<BagHandle> }) {
  const [bags, setBags] = useState([12, 8])
  useImperativeHandle(ref, () => ({
    weight: () => bags.reduce((sum, kilos) => sum + kilos, 0),
    empty: () => setBags([]),
  }), [bags])
  return <button onClick={() => setBags([...bags, 10])}>Add a bag</button>
}

export function LockerSize() {
  const list = useRef<BagHandle>(null)
  const heavy = (list.current?.weight() ?? 0) > 25

  return (
    <>
      <BagList ref={list} />
      <button onClick={() => list.current?.empty()}>Empty</button>
      <p>{heavy ? 'Take a large locker' : 'A small locker will do'}</p>
    </>
  )
}
