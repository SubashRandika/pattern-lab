import type { Post, Posts } from './replies'

/** What the server sends: replies inside replies. */
export type Sent = { id: string; text: string; likes: number; replies: Sent[] }

/** Flattens a thread once, when it arrives. The page works with the table only. */
export function normalize(root: Sent): Posts {
  const posts: Posts = {}
  const visit = ({ replies, ...rest }: Sent): void => {
    const post: Post = { ...rest, replyIds: replies.map((reply) => reply.id) }
    posts[post.id] = post
    replies.forEach(visit)
  }
  visit(root)
  return posts
}
