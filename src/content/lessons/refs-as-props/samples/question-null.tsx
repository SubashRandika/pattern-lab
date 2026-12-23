import { useRef, type ComponentProps } from 'react'

function Hint({ text }: ComponentProps<'p'> & { text: string }) {
  return <p>{text}</p>
}

export function Lesson() {
  const hint = useRef<HTMLParagraphElement>(null)
  return (
    <>
      <Hint ref={hint} text="Roll the r in perro." />
      <button onClick={() => console.log(hint.current)}>Say it</button>
    </>
  )
}
