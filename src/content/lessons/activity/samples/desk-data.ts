export type Message = { from: 'customer' | 'agent'; text: string }

export type Thread = { id: number; customer: string; subject: string; messages: Message[] }

export const threads: Thread[] = [
  { id: 1, customer: 'Amara', subject: 'A broken kettle', messages: [{ from: 'customer', text: 'My kettle arrived broken.' }] },
  { id: 2, customer: 'Jonas', subject: 'A new address', messages: [{ from: 'customer', text: 'I have moved. Where do I change my address?' }] },
  { id: 3, customer: 'Mei', subject: 'A lost password', messages: [{ from: 'customer', text: 'The reset link does not arrive.' }] },
]

/** The live connections that are open now, and how often the customer starts or stops typing. */
export const live = { open: 0, every: 2000 }

/** A live connection to one conversation. It returns a function that closes it. */
export function connect(id: number, onTyping: (typing: boolean) => void): () => void {
  live.open++
  let typing = false
  const timer = setInterval(() => {
    typing = !typing
    onTyping(typing)
  }, live.every)
  return () => {
    live.open--
    clearInterval(timer)
  }
}

/** Messages sent to customers, in order. */
export const sent: string[] = []
export const send = (id: number, text: string) => void sent.push(`${id}: ${text}`)

/** The history of a conversation, loaded once. `wait` is how long the server takes. */
export const history = { wait: 600, started: [] as number[] }
const loaded = new Map<number, Promise<Message[]>>()
export function loadHistory(id: number): Promise<Message[]> {
  let promise = loaded.get(id)
  if (!promise) {
    history.started.push(id)
    promise = new Promise((resolve) => setTimeout(() => resolve([{ from: 'customer', text: `Earlier: ticket ${id} was opened.` }]), history.wait))
    loaded.set(id, promise)
  }
  return promise
}
