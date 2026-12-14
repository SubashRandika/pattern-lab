import { useReducer } from 'react'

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

const answered = (state: QuizState) => {
  const question = state.questions[state.index]
  return question !== undefined && question.id in state.answers
}
const last = (state: QuizState) => state.index === state.questions.length - 1

export function quizReducer(state: QuizState, action: Action): QuizState {
  switch (action.type) {
    case 'answered':
      if (state.finished) return state
      return { ...state, answers: { ...state.answers, [action.question]: action.option } }
    case 'went_on':
      if (!answered(state) || last(state)) return state
      return { ...state, index: state.index + 1 }
    case 'went_back':
      if (state.index === 0) return state
      return { ...state, index: state.index - 1, answers: {} }
    case 'finished':
      if (!answered(state) || !last(state)) return state
      return { ...state, finished: true }
    case 'restarted':
      return createQuiz(state.questions)
  }
}

export function Quiz({ questions }: { questions: Question[] }) {
  const [state, dispatch] = useReducer(quizReducer, questions, createQuiz)
  const question = questions[state.index]

  if (state.finished || !question) {
    const score = questions.filter((q) => state.answers[q.id] === q.right).length
    return (
      <>
        <p>You got {score} of {questions.length} right.</p>
        <button onClick={() => dispatch({ type: 'restarted' })}>Start again</button>
      </>
    )
  }

  return (
    <>
      <p>Question {state.index + 1} of {questions.length}</p>
      <h2>{question.text}</h2>
      {question.options.map((option) => (
        <label key={option}>
          <input type="radio" name={question.id} checked={state.answers[question.id] === option} onChange={() => dispatch({ type: 'answered', question: question.id, option })} /> {option}
        </label>
      ))}
      <button disabled={state.index === 0} onClick={() => dispatch({ type: 'went_back' })}>Back</button>
      {last(state)
        ? <button disabled={!answered(state)} onClick={() => dispatch({ type: 'finished' })}>Finish</button>
        : <button disabled={!answered(state)} onClick={() => dispatch({ type: 'went_on' })}>Next</button>}
    </>
  )
}
