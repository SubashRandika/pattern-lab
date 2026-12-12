import { Tasks } from './tasks'

const start = [
  { id: 1, title: 'Bake', done: false },
  { id: 2, title: 'Shop', done: true },
  { id: 3, title: 'Clean', done: false },
]

export function App() {
  return <Tasks start={start} />
}
