import { summarize } from './csv'

self.onmessage = async (event: MessageEvent<File>) => {
  const text = await event.data.text()
  self.postMessage(summarize(text))
}
