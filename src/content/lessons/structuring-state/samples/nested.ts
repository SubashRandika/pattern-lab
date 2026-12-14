export type Post = { id: string; text: string; likes: number; closed?: boolean; replies: Post[] }

export const start: Post[] = [
  { id: 'p1', text: 'Not before the tests pass', likes: 1, replies: [
    { id: 'p2', text: 'They pass now', likes: 0, replies: [] },
  ] },
  { id: 'p3', text: 'The icons look blurry', likes: 0, replies: [] },
]

/** What the server sends a little later: one more post. */
export const later: Post[] = [...start, { id: 'p4', text: 'Fixed the icons', likes: 0, replies: [] }]

/** Changes one post, however deep it is. Every post in the thread is copied on the way. */
export function update(posts: Post[], id: string, change: (post: Post) => Post): Post[] {
  return posts.map((post) => (post.id === id ? change(post) : { ...post, replies: update(post.replies, id, change) }))
}
