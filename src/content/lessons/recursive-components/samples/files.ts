/** A file, or a folder when it has children. */
export type Entry = { name: string; children?: Entry[] }

export const project: Entry[] = [
  { name: 'src', children: [
    { name: 'pages', children: [
      { name: 'blog', children: [{ name: 'post.tsx' }] },
      { name: 'home.tsx' },
    ] },
    { name: 'app.tsx' },
  ] },
  { name: 'readme.md' },
]
