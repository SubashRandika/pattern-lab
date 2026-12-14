export type Photo = { src: string; alt: string }

export const product = {
  name: 'Red running shoes',
  description: 'Light shoes for long runs.\n\nThe sole is made from recycled rubber.',
  gallery: [
    { src: '/photos/red-shoes-top.jpg', alt: 'The shoes from above' },
    { src: '/photos/red-shoes-sole.jpg', alt: 'The sole, with its deep grooves' },
    { src: '/photos/red-shoes-worn.jpg', alt: 'The shoes worn on a forest path' },
  ] satisfies Photo[],
}
