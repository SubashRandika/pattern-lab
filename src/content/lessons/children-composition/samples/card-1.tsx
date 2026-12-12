type CardProps = { title: string; text: string }

export function Card({ title, text }: CardProps) {
  return (
    <section>
      <h2>{title}</h2>
      <p>{text}</p>
    </section>
  )
}
