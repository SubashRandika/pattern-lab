type CardProps = { title: string; text?: string; fieldLabel?: string; buttonText?: string; onButton?: () => void }

export function Card({ title, text, fieldLabel, buttonText, onButton }: CardProps) {
  return (
    <section>
      <h2>{title}</h2>
      {text && <p>{text}</p>}
      {fieldLabel && <input aria-label={fieldLabel} />}
      {buttonText && <button onClick={onButton}>{buttonText}</button>}
    </section>
  )
}
