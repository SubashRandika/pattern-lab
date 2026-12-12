type CardProps = {
  title: string; text?: string; linkText?: string; linkHref?: string; items?: string[]
  buttonText?: string; onButton?: () => void; buttonFirst?: boolean
}

export function Card({ title, text, linkText, linkHref, items, buttonText, onButton, buttonFirst }: CardProps) {
  const button = buttonText && <button onClick={onButton}>{buttonText}</button>
  return (
    <section>
      <h2>{title}</h2>
      {buttonFirst && button}
      {text && <p>{text} {linkText && <a href={linkHref}>{linkText}</a>}</p>}
      {items && <ul>{items.map((item) => <li key={item}>{item}</li>)}</ul>}
      {!buttonFirst && button}
    </section>
  )
}
