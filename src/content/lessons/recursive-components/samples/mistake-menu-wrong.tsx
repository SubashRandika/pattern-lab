type Item = { title: string; href?: string; items?: Item[] }

function MenuItem({ item, depth }: { item: Item; depth: number }) {
  if (depth === 1) return <li><a href={item.href}>{item.title}</a></li>
  return (
    <section>
      <h2>{item.title}</h2>
      <ul>{item.items?.map((inner) => <MenuItem key={inner.title} item={inner} depth={depth + 1} />)}</ul>
    </section>
  )
}

const menu: Item[] = [{ title: 'Learn', items: [{ title: 'Guides', href: '/guides' }, { title: 'Courses', href: '/courses' }] }]
export const Menu = () => <nav>{menu.map((item) => <MenuItem key={item.title} item={item} depth={0} />)}</nav>
