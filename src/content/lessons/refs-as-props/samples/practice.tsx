import { useRef, useState } from 'react'
import { AnswerField } from './answer-field'

const words = [
  { english: 'cat', spanish: 'gato' },
  { english: 'house', spanish: 'casa' },
  { english: 'water', spanish: 'agua' },
]

export function Practice() {
  const field = useRef<HTMLInputElement>(null)
  const [index, setIndex] = useState(0)
  const [answer, setAnswer] = useState('')
  const [result, setResult] = useState('')
  const word = words[index % words.length]!

  function check() {
    if (answer.trim().toLowerCase() === word.spanish) {
      setIndex(index + 1)
      setAnswer('')
      setResult('Right!')
    } else {
      setResult('Not quite. Try again.')
    }
    field.current?.focus()
  }

  return (
    <>
      <AnswerField ref={field} english={word.english} value={answer} onChange={setAnswer} />
      <button onClick={check}>Check</button>
      {result && <p role="status">{result}</p>}
    </>
  )
}
