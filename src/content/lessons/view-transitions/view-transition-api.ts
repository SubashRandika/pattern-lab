// For the tests only. jsdom has no View Transition API, and without one React starts no view transitions.
// This stand-in does what the browser does for React: it runs React's update, and reports when it has finished.

/** A part that takes part in a view transition, as React marked it. */
export type Named = { name: string; className: string | null; element: HTMLElement }

export type Started = {
  types: string[]
  /** What React had named when it asked: the page as it was. */
  before: Named[]
  /** What was named once React had changed the page. */
  after: Named[]
  finish: () => void
}

/** Every element that has a view-transition-name, other than none. */
export function named(root: ParentNode = document): Named[] {
  return [...root.querySelectorAll<HTMLElement>('[style]')].flatMap((element) => {
    const style = element.getAttribute('style') ?? ''
    const name = /view-transition-name:\s*([^;]+)/.exec(style)?.[1]?.trim()
    if (!name || name === 'none') return []
    return [{ name, className: /view-transition-class:\s*([^;]+)/.exec(style)?.[1]?.trim() ?? null, element }]
  })
}

type Patched = { startViewTransition?: unknown; fonts?: unknown; getAnimations?: unknown }

/** Puts the stand-in in place. Call `restore` when the test ends. */
export function installViewTransitions() {
  const started: Started[] = []
  const doc = document as unknown as Patched
  const element = Element.prototype as unknown as { animate?: unknown; getAnimations?: unknown }
  const saved = { fonts: Object.getOwnPropertyDescriptor(document, 'fonts'), animate: element.animate, getAnimations: element.getAnimations }

  // React waits for fonts and reads the animations it starts. Here there are none to wait for.
  Object.defineProperty(document, 'fonts', { configurable: true, value: { status: 'loaded', ready: Promise.resolve() } })
  element.animate = () => ({ finished: Promise.resolve(), cancel() {}, effect: null })
  element.getAnimations = () => []
  doc.getAnimations = () => []

  doc.startViewTransition = ({ update, types }: { update: () => unknown; types?: string[] | null }) => {
    let finish = () => {}
    const finished = new Promise<void>((resolve) => { finish = resolve })
    const call: Started = { types: types ?? [], before: named(), after: [], finish: () => finish() }
    started.push(call)
    const updated = Promise.resolve().then(async () => { await update(); call.after = named() })
    return { ready: updated, updateCallbackDone: updated, finished: updated.then(() => finished), skipTransition: call.finish, types: new Set(types ?? []) }
  }

  return {
    started,
    /** Ends every animation that is running, as the browser does when they are over. */
    finishAll: () => { for (const call of started) call.finish() },
    restore() {
      delete doc.startViewTransition
      delete doc.getAnimations
      if (saved.fonts) Object.defineProperty(document, 'fonts', saved.fonts)
      else delete doc.fonts
      element.animate = saved.animate
      element.getAnimations = saved.getAnimations
    },
  }
}
