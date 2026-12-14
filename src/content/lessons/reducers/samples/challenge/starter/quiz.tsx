import { useState } from 'react'

export type Question = { id: string; text: string; options: string[]; right: string }

export type QuizState = { questions: Question[]; index: number; answers: Record<string, string>; finished: boolean }

export type Action =
  | { type: 'answered'; question: string; option: string }
  | { type: 'went_on' }
  | { type: 'went_back' }
  | { type: 'finished' }
  | { type: 'restarted' }

export function createQuiz(questions: Question[]): QuizState {
  return { questions, index: 0, answers: {}, finished: false }
}

export function quizReducer(state: QuizState, action: Action): QuizState {
  throw new Error(`Not written yet. Move the rules of the quiz here, starting with “${action.type}”.`)
}

export function Quiz({ questions }: { questions: Question[] }) {
  const [index, setIndex] = useState(0)
  const [answers, setAnswers] = useState<Record<string, string>>({})
  const [finished, setFinished] = useState(false)

  const question = questions[index]
  const last = index === questions.length - 1

  if (finished || !question) {
    const score = questions.filter((q) => answers[q.id] === q.right).length
    return (
      <>
        <p>You got {score} of {questions.length} right.</p>
        <button onClick={() => { setIndex(0); setFinished(false) }}>Start again</button>
      </>
    )
  }

  return (
    <>
      <p>Question {index + 1} of {questions.length}</p>
      <h2>{question.text}</h2>
      {question.options.map((option) => (
        <label key={option}>
          <input type="radio" name={question.id} checked={answers[question.id] === option} onChange={() => setAnswers({ ...answers, [question.id]: option })} /> {option}
        </label>
      ))}
      <button disabled={index === 0} onClick={() => setIndex(index - 1)}>Back</button>
      {last ? <button onClick={() => setFinished(true)}>Finish</button> : <button onClick={() => setIndex(index + 1)}>Next</button>}
    </>
  )
}
