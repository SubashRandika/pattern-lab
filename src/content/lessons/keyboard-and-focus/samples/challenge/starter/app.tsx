import { Board, type Task } from './board'

const start: Task[] = [
  { id: 'notes', title: 'Write the release notes', column: 'To do', mine: true },
  { id: 'login', title: 'Fix the login page', column: 'To do', mine: false },
  { id: 'day', title: 'Plan the team day', column: 'Doing', mine: true },
  { id: 'logo', title: 'Update the logo', column: 'Done', mine: false },
]

export function App() {
  return <Board start={start} />
}
