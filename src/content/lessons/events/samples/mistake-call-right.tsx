type PhotosProps = { photos: string[]; remove: (photo: string) => void }

export function Photos({ photos, remove }: PhotosProps) {
  return photos.map((photo) => (
    <p key={photo}>
      {photo}
      <button onClick={() => remove(photo)}>Remove</button>
    </p>
  ))
}
