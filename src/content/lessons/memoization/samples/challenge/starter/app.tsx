import { Inbox, type Message } from './inbox'

const people = ['Ada', 'Grace', 'Alan', 'Edsger', 'Barbara']
const subjects = ['Lunch on Friday?', 'Slides for Monday', 'Chess club', 'Review notes', 'Train times']

const messages: Message[] = Array.from({ length: 1000 }, (_, i) => ({
  id: 1001 + i,
  from: people[i % people.length] ?? 'Someone',
  subject: `${subjects[i % subjects.length] ?? 'Hello'} (${i + 1})`,
  body: 'See you soon.',
  read: i % 3 === 2,
}))

export function App() {
  return <Inbox initial={messages} />
}
