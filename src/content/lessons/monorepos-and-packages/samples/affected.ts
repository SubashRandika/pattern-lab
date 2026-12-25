type Package = { dependencies?: Record<string, string> }

/** The changed packages, and everything that needs them. */
export function affected(packages: Record<string, Package>, changed: string[]) {
  const found = new Set(changed)
  for (const name of found) { // also visits what is added on the way
    for (const [other, { dependencies = {} }] of Object.entries(packages)) {
      if (name in dependencies) found.add(other)
    }
  }
  return [...found]
}
