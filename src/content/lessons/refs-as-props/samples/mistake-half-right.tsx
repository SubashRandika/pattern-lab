import { useRef, type ComponentProps } from 'react'

type AnswerProps = ComponentProps<'input'>

function Answer(props: AnswerProps) {
  return <input aria-label="Your answer" {...props} />
}

export function Quiz() {
  const field = useRef<HTMLInputElement>(null)
  return (
    <>
      <button onClick={() => field.current?.focus()}>Start</button>
      <Answer ref={field} />
    </>
  )
}
