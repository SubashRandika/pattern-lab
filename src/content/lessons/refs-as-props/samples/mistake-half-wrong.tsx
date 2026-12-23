import { forwardRef, useRef, type ComponentProps } from 'react'

type AnswerProps = ComponentProps<'input'>

const Answer = forwardRef<HTMLInputElement, AnswerProps>(function Answer(props) {
  return <input aria-label="Your answer" {...props} />
})

export function Quiz() {
  const field = useRef<HTMLInputElement>(null)
  return (
    <>
      <button onClick={() => field.current?.focus()}>Start</button>
      <Answer ref={field} />
    </>
  )
}
