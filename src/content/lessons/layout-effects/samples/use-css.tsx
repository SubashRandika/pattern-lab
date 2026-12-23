import { useInsertionEffect, type ReactNode } from 'react'

const added = new Set<string>()

/** Adds the CSS once for the whole page, and returns its class. */
export function useCss(css: string) {
  const name = `css-${hash(css)}`

  useInsertionEffect(() => {
    if (added.has(name)) return
    added.add(name)
    const style = document.createElement('style')
    style.textContent = `.${name} { ${css} }`
    document.head.append(style)
  }, [name, css])

  return name
}

function hash(text: string) {
  let sum = 7
  for (const letter of text) sum = (sum * 31 + letter.charCodeAt(0)) >>> 0
  return sum.toString(36)
}

export function Sign({ children }: { children: ReactNode }) {
  const name = useCss('font-size: 32px; padding: 8px; border: 4px solid')
  return <strong className={name}>{children}</strong>
}
