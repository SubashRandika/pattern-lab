import { once } from './cache'

export type Message = { id: number; subject: string; body: string }

const wait = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms))
const messages: Message[] = [
  { id: 1, subject: 'Hut booking confirmed', body: 'Your beds for Saturday are booked.' },
  { id: 2, subject: 'Map for Saturday', body: 'The route is attached.' },
]

export const getFolders = () => once('folders', () => wait(300).then(() => ['Inbox', 'Sent', 'Trips']))
export const getMessages = (folder: string) => once(`messages:${folder}`, () => wait(800).then(() => messages))
export const getMessage = (id: number) => once(`message:${id}`, () => wait(1500).then(() => messages.find((m) => m.id === id)!))
