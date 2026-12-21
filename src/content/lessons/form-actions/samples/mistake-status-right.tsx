import { SendButton } from './send-button'

export function TitleForm({ send }: { send: (data: FormData) => Promise<void> }) {
  return (
    <form action={send}>
      <label>Title <input name="title" /></label>
      <SendButton />
    </form>
  )
}
