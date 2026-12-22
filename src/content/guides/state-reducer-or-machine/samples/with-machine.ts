import { useReducer } from 'react'
import { start, type Exam, type ExamEvent } from './start'

/** The state first, and in it only the events it takes. */
export function machine(state: Exam, event: ExamEvent): Exam {
  switch (state.status) {
    case 'waiting':
      return event.type === 'begin' ? { ...state, status: 'writing', left: event.minutes } : state
    case 'writing':
      if (event.type === 'tick') return { ...state, left: state.left - 1 }
      if (event.type === 'handIn') return { ...state, status: 'handed in', handIns: state.handIns + 1 }
      if (event.type === 'timeUp') return { ...state, status: 'time up' }
      return state
    default:
      return state
  }
}

export const useExam = () => useReducer(machine, start)
