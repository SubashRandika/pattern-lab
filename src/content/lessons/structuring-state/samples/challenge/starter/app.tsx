import { Board, type Column } from './board'

const todo: Column = { id: 'todo', title: 'To do', cards: [{ id: 'c1', title: 'Write tests', notes: 'Login and logout' }, { id: 'c2', title: 'Plan the sprint', notes: 'Ask the team first' }] }
const doing: Column = { id: 'doing', title: 'Doing', cards: [{ id: 'c3', title: 'Fix the login', notes: 'Only on phones' }] }
const done: Column = { id: 'done', title: 'Done', cards: [] }

/** What the server says a little later: someone added a card at the top. */
const latest = [{ ...todo, cards: [{ id: 'c4', title: 'Update the docs', notes: 'The new login' }, ...todo.cards] }, doing, done]

export function App() {
  return <Board start={[todo, doing, done]} latest={latest} />
}
