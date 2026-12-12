type CardProps = { title: string; text: string; linkText?: string; linkHref?: string }

export function Card({ title, text, linkText, linkHref }: CardProps) {
  return (
    <section>
      <h2>{title}</h2>
      <p>{text} {linkText && <a href={linkHref}>{linkText}</a>}</p>
    </section>
  )
}
