import type { Scene } from '@/engines/viz/scene-schema'

const code = (from: number, to: number) => ({ sample: 'thread.tsx', lines: [from, to] as [number, number] })
const rendering = { status: 'rendering' } as const
const skipped = { status: 'skipped' } as const

export const scene: Scene = {
  nodes: [
    { id: 'thread', kind: 'component', label: 'Thread', shape: 'square', at: [1.4, 0], about: 'Owns two values: the table of posts, and the set of posts whose replies are hidden.' },
    { id: 'post', kind: 'component', label: 'Post', shape: 'circle', at: [2.9, 0], about: 'Draws one post, found in the table by its id, and then a Post for each id in its replyIds.' },
    { id: 'posts', kind: 'state', label: 'posts', shape: 'ring', at: [0.4, 1.2], about: 'The data: every post once, under its id. A reply is not inside its parent. The parent only lists its id.' },
    { id: 'closed', kind: 'state', label: 'closed', shape: 'bar', at: [2.4, 1.2], about: 'The screen: the ids of the posts whose replies are hidden. It is not part of the data, so new data does not touch it.' },
    { id: 'p1', kind: 'state', label: 'p1', at: [0, 2.4], about: '“Not before the tests pass”, a reply to the first post. Its own reply is p2.' },
    { id: 'p2', kind: 'state', label: 'p2', at: [1.2, 2.4], about: '“They pass now”, a reply to a reply. In the table it is no deeper than any other post.' },
    { id: 'p3', kind: 'state', label: 'p3', at: [2.4, 2.4], about: '“The icons look blurry”, another reply to the first post.' },
  ],
  edges: [
    { id: 'read-posts', from: 'posts', to: 'thread', kind: 'returns' },
    { id: 'read-closed', from: 'closed', to: 'thread', kind: 'returns' },
    { id: 'draw', from: 'thread', to: 'post', kind: 'renders' },
    { id: 'like', from: 'thread', to: 'posts', kind: 'event' },
    { id: 'hide', from: 'thread', to: 'closed', kind: 'event' },
  ],
  steps: [
    {
      id: 'first', title: 'Every post once', caption: '`posts` is a table: each post under its id, at the same level. The replies of a post are only a list of ids. `Thread` runs, and a `Post` runs for each of the four posts.',
      set: { thread: rendering, post: { status: 'rendering', value: '4 posts drawn' }, posts: { status: 'active', value: '4 posts' }, closed: { status: 'active', value: '(none)' }, p1: { status: 'active', value: '1 like' }, p2: { status: 'active', value: '0 likes' }, p3: { status: 'active', value: '0 likes' } },
      flow: ['read-posts', 'read-closed', 'draw'], code: code(4, 19), runs: ['Thread', 'Post', 'Post', 'Post', 'Post'],
    },
    {
      id: 'like', title: 'A like for “They pass now”', caption: 'That post is a reply to a reply. The handler still replaces **one** entry: a new `p2` in a new table. `p1` and `p3` are the very same objects as before. Nothing walked through the levels.',
      set: { thread: { status: 'active' }, posts: { status: 'active', value: 'a new table' }, p2: { status: 'active', value: '1 like' }, p1: skipped, p3: skipped },
      flow: ['like'], code: { sample: 'flat.ts', lines: [20, 23] },
    },
    {
      id: 'render', title: 'Every Post runs again', caption: '`Thread` has new state, so it runs, and so does each `Post`, also those whose post did not change. A flat table makes the **change** simple. It does not make the render smaller.',
      set: { thread: rendering, post: { status: 'rendering', value: '4 posts drawn' } },
      flow: ['read-posts', 'draw'], code: code(26, 33), runs: ['Thread', 'Post', 'Post', 'Post', 'Post'],
    },
    {
      id: 'hide', title: 'Hide the replies to p1', caption: '`closed` gets a new set, with `p1` in it. The table is not touched: hiding is about the screen, not about the posts. `Post` runs three times now, because nothing draws `p2`.',
      set: { thread: rendering, closed: { status: 'active', value: 'p1' }, posts: skipped, post: { status: 'rendering', value: '3 posts drawn' }, p2: skipped },
      flow: ['hide', 'read-closed', 'draw'], code: code(9, 14), runs: ['Thread', 'Post', 'Post', 'Post'],
    },
    {
      id: 'load', title: 'New posts arrive', caption: 'The server’s newer table replaces the old one, with a fifth post. `closed` is not part of the data, so the replies to `p1` stay hidden.',
      set: { thread: rendering, posts: { status: 'active', value: '5 posts' }, closed: { status: 'active', value: 'p1' }, post: { status: 'rendering', value: '4 posts drawn' }, p2: skipped },
      flow: ['like', 'read-posts', 'read-closed', 'draw'], code: code(18, 19), runs: ['Thread', 'Post', 'Post', 'Post', 'Post'],
    },
  ],
}
