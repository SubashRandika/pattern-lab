import StarIcon from './icon'

export function NoteTitle({ title }: { title: string }) {
  return (
    <h2>
      {title}
      <StarIcon />
    </h2>
  )
}
