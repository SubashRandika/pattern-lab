import { useReducer } from 'react'
import { start, type Exam, type ExamEvent } from './start'
import { machine } from './with-machine'

type State = Exam & { extended?: boolean }
/** A school’s rule gets the event and what the machine proposes. A refused event proposes the same state. */
type Rule = (state: State, event: ExamEvent, proposed: State) => State

export const useExam = (rule: Rule = (_, __, proposed) => proposed) =>
  useReducer((state: State, event: ExamEvent) => rule(state, event, machine(state, event)), start)

export const extraTime = (minutes: number): Rule => (state, event, proposed) =>
  event.type === 'timeUp' && proposed.status === 'time up' && !state.extended ? { ...state, left: minutes, extended: true } : proposed
