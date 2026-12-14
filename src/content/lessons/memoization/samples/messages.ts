export type Message = { id: number; from: string; subject: string; body: string; sent: Date; read: boolean }

const people = ['Ada', 'Grace', 'Alan', 'Edsger', 'Barbara']
const subjects = ['Lunch on Friday?', 'Slides for Monday', 'Chess club', 'Review notes', 'Train times']

/** 1,000 messages, the newest first. */
export const allMessages: Message[] = Array.from({ length: 1000 }, (_, i) => ({
  id: 1001 + i,
  from: people[i % people.length] ?? 'Someone',
  subject: subjects[i % subjects.length] ?? 'Hello',
  body: 'See you soon.',
  sent: new Date(Date.UTC(2026, 11, 14 - (i % 28))),
  read: i % 3 === 2,
}))
