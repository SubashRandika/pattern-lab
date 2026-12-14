export type Filters = { search: string; category: string; min: string; max: string; inStock: boolean }

export const none: Filters = { search: '', category: 'all', min: '', max: '', inStock: false }

/** One line that says what the shop is showing. */
export function describe({ search, category, min, max, inStock }: Filters) {
  const words = [category === 'all' ? 'Everything' : category, `${min || 'any'} to ${max || 'any'}`]
  if (inStock) words.push('in stock')
  if (search) words.push(`“${search}”`)
  return words.join(', ')
}
