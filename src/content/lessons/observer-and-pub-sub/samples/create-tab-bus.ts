import { createBus } from './create-bus'

/** Like createBus, but the other tabs of this site hear it too. */
export function createTabBus<T>(name: string) {
  const here = createBus<T>()
  const channel = new BroadcastChannel(name)
  channel.onmessage = (message) => here.tell(message.data)

  return {
    listen: here.listen,
    tell(event: T) {
      here.tell(event)
      channel.postMessage(event)
    },
    close: () => channel.close(),
  }
}
