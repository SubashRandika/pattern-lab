const colours = ['Red', 'Blue', 'Green', 'White', 'Black']
const kinds = ['Tea', 'Coffee', 'Mug', 'Teapot', 'Grinder', 'Filter', 'Kettle', 'Cup']

/** The names of 100,000 products in a shop’s catalogue, each one different. */
export const names = Array.from({ length: 100000 }, (_, i) => `${colours[i % 5]} ${kinds[Math.floor(i / 5) % 8]} ${i + 1}`)
