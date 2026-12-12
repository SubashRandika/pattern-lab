import { readMessage, type CheckMessage, type RunMessage, type SandboxMessage } from './protocol'

export type SandboxEvent = SandboxMessage | { type: 'stuck' }

/** How long a started sandbox may stay silent before we decide the learner's code is stuck. */
export const stuckAfter = 5000
/** How long a new sandbox may take to start. Busy or slow computers need longer. */
export const startWithin = 20_000

/**
 * Puts a sandboxed iframe in `container` and talks to it over a private channel.
 * The iframe has an opaque origin: it cannot read the app, its storage or its cookies.
 */
export function createSandbox(container: HTMLElement, onEvent: (event: SandboxEvent) => void, { page = '/sandbox.html', title = 'Preview of your code', hidden = false } = {}) {
  let frame: HTMLIFrameElement | null = null
  let port: MessagePort | null = null
  let ready = false
  let pending: RunMessage | CheckMessage | null = null
  let lastHeard = Date.now()
  let startedAt = Date.now()
  let watching = true

  const send = () => {
    if (ready && port && pending) port.postMessage(pending)
  }

  function start() {
    port?.close()
    frame?.remove()
    port = null
    ready = false
    watching = true
    startedAt = Date.now()
    lastHeard = startedAt
    const next = document.createElement('iframe')
    // Forms may be handled by the learner's code. The page's own policy keeps them from being sent.
    next.setAttribute('sandbox', 'allow-scripts allow-forms')
    next.title = title
    if (hidden) {
      next.tabIndex = -1
      // Checks click and type without the learner touching the frame, which browsers otherwise block.
      next.allow = 'focus-without-user-activation'
    }
    next.src = page
    next.className = 'size-full border-0 bg-white'
    // Fires again if the learner's code reloads the frame, so each load gets a fresh channel.
    next.addEventListener('load', () => {
      port?.close()
      ready = false
      const channel = new MessageChannel()
      port = channel.port1
      port.onmessage = ({ data }: MessageEvent<unknown>) => {
        lastHeard = Date.now()
        const message = readMessage(data)
        if (!message) return
        if (message.type === 'ready') {
          ready = true
          send()
        }
        onEvent(message)
      }
      next.contentWindow?.postMessage('connect', '*', [channel.port2])
    })
    container.append(next)
    frame = next
  }

  const timer = setInterval(() => {
    const silent = ready ? Date.now() - lastHeard > stuckAfter : Date.now() - startedAt > startWithin
    if (!watching || !silent) return
    watching = false
    onEvent({ type: 'stuck' })
  }, 500)

  start()
  return {
    run(message: RunMessage | CheckMessage) {
      pending = message
      send()
    },
    /** A new iframe. The caller decides whether to run anything in it. */
    restart() {
      pending = null
      start()
    },
    destroy() {
      clearInterval(timer)
      port?.close()
      frame?.remove()
    },
  }
}

export type Sandbox = ReturnType<typeof createSandbox>
