export type PostId = string
export type Post = { id: PostId; text: string; likes: number; replyIds: PostId[] }
export type Posts = Record<PostId, Post>

/** A new reply changes two entries: the reply itself, and the list of its parent. */
export function replied(posts: Posts, parentId: PostId, reply: Post): Posts {
  const parent = posts[parentId]
  if (!parent) return posts
  return {
    ...posts,
    [reply.id]: reply,
    [parentId]: { ...parent, replyIds: [...parent.replyIds, reply.id] },
  }
}

/** The post, and every reply below it. */
export function family(posts: Posts, id: PostId): PostId[] {
  const replyIds = posts[id]?.replyIds ?? []
  return [id, ...replyIds.flatMap((replyId) => family(posts, replyId))]
}
