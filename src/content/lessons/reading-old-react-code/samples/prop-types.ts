/** Stands for the package `prop-types`, which is not installed here. */
const number = {
  isRequired(props: Record<string, unknown>, name: string) {
    if (typeof props[name] === 'number') return null
    return new Error(`\`${name}\` is not a number`)
  },
}

const types = { number }
export default types
