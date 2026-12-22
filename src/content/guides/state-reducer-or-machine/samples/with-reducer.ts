import { useReducer } from 'react'
import { exam, start, type Exam, type ExamEvent } from './start'

type ExamReducer = (state: Exam & { extended?: boolean }, event: ExamEvent) => Exam & { extended?: boolean }

/** The caller may bring a reducer of its own. */
export const useExam = (reducer: ExamReducer = exam) => useReducer(reducer, start)

/** One school’s rule: pupils with extra time get more minutes, once. */
export const extraTime = (minutes: number): ExamReducer => (state, event) => {
  if (event.type === 'timeUp' && state.status === 'writing' && !state.extended) return { ...state, left: minutes, extended: true }
  return exam(state, event)
}
