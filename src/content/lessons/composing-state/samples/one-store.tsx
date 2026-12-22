import { createContext, use, useEffect, useReducer, type Dispatch } from 'react'
import { addHours, loadWeek, type Entry } from './api'

type Everything = { running: { project: string; minutes: number } | null; week: Entry[]; note: string }
type Action =
  | { type: 'start'; project: string } | { type: 'stop' }
  | { type: 'loaded'; week: Entry[] } | { type: 'note'; text: string }

function everything(state: Everything, action: Action): Everything {
  switch (action.type) {
    case 'start': return { ...state, running: { project: action.project, minutes: 0 } }
    case 'stop': return state.running ? { ...state, running: null, week: [...state.week, { id: Date.now(), ...state.running }] } : state
    case 'loaded': return { ...state, week: action.week }
    case 'note': return { ...state, note: action.text }
  }
}

const Store = createContext<{ state: Everything; dispatch: Dispatch<Action> } | null>(null)
const useStore = () => use(Store)!

export function TimesheetApp() {
  const [state, dispatch] = useReducer(everything, { running: null, week: [], note: '' })
  useEffect(() => {
    void loadWeek().then((week) => dispatch({ type: 'loaded', week }))
  }, [])
  return (
    <Store value={{ state, dispatch }}>
      <Header />
      <WeekList />
      <NoteField />
      <Reports />
    </Store>
  )
}

function Header() {
  const { state, dispatch } = useStore()
  if (!state.running) return <button onClick={() => dispatch({ type: 'start', project: 'Website' })}>Start Website</button>
  const { project, minutes } = state.running
  return <button onClick={() => { void addHours(project, minutes); dispatch({ type: 'stop' }) }}>Stop {project}</button>
}

function WeekList() {
  const { state } = useStore()
  return <ul>{state.week.map((entry) => <li key={entry.id}>{entry.project}: {entry.minutes} min</li>)}</ul>
}

function NoteField() {
  const { state, dispatch } = useStore()
  return <label>Note for the client <input value={state.note} onChange={(e) => dispatch({ type: 'note', text: e.target.value })} /></label>
}

function Reports() {
  const { state } = useStore()
  return <p>Reports: {state.week.reduce((sum, entry) => sum + entry.minutes, 0)} min</p>
}
