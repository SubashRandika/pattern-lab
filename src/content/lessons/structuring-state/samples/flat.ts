export type Post = { id: string; text: string; likes: number; replyIds: string[] }
export type Posts = Record<string, Post>

/** Every post once, under its id. The thread starts with the post called root. */
export const start: Posts = {
  root: { id: 'root', text: 'Ship it on Friday?', likes: 2, replyIds: ['p1', 'p3'] },
  p1: { id: 'p1', text: 'Not before the tests pass', likes: 1, replyIds: ['p2'] },
  p2: { id: 'p2', text: 'They pass now', likes: 0, replyIds: [] },
  p3: { id: 'p3', text: 'The icons look blurry', likes: 0, replyIds: [] },
}

/** What the server sends a little later: one more post. */
export const later: Posts = {
  ...start,
  root: { id: 'root', text: 'Ship it on Friday?', likes: 2, replyIds: ['p1', 'p3', 'p4'] },
  p4: { id: 'p4', text: 'Fixed the icons', likes: 0, replyIds: [] },
}

/** One new entry in a new table. Every other post stays the same object. */
export function liked(posts: Posts, id: string): Posts {
  const post = posts[id]
  return post ? { ...posts, [id]: { ...post, likes: post.likes + 1 } } : posts
}
