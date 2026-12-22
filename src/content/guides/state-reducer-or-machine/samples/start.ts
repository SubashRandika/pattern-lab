import { useReducer } from 'react'

export type Exam = { status: 'waiting' | 'writing' | 'handed in' | 'time up'; left: number; handIns: number }
export type ExamEvent = { type: 'begin'; minutes: number } | { type: 'tick' } | { type: 'handIn' } | { type: 'timeUp' }

export const start: Exam = { status: 'waiting', left: 0, handIns: 0 }

/** The hook every school shares. Each event does the same, whatever the exam is doing. */
export function exam(state: Exam, event: ExamEvent): Exam {
  switch (event.type) {
    case 'begin': return { ...state, status: 'writing', left: event.minutes }
    case 'tick': return { ...state, left: state.left - 1 }
    case 'handIn': return { ...state, status: 'handed in', handIns: state.handIns + 1 }
    case 'timeUp': return { ...state, status: 'time up' }
  }
}

export const useExam = () => useReducer(exam, start)
