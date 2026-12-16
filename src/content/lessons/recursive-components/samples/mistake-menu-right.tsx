type Link = { title: string; href: string }

function Section({ title, links }: { title: string; links: Link[] }) {
  return (
    <section>
      <h2>{title}</h2>
      <ul>{links.map((link) => <li key={link.href}><a href={link.href}>{link.title}</a></li>)}</ul>
    </section>
  )
}

const menu = [{ title: 'Learn', links: [{ title: 'Guides', href: '/guides' }, { title: 'Courses', href: '/courses' }] }]
export const Menu = () => <nav>{menu.map((section) => <Section key={section.title} {...section} />)}</nav>
