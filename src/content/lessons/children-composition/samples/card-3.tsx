type CardProps = { title: string; text?: string; linkText?: string; linkHref?: string; items?: string[] }

export function Card({ title, text, linkText, linkHref, items }: CardProps) {
  return (
    <section>
      <h2>{title}</h2>
      {text && <p>{text} {linkText && <a href={linkHref}>{linkText}</a>}</p>}
      {items && <ul>{items.map((item) => <li key={item}>{item}</li>)}</ul>}
    </section>
  )
}
