export function Photos({ photos, open }: { photos: string[]; open: (photo: string) => void }) {
  return <ul>{photos.map((photo) => <li key={photo}><button onClick={() => open(photo)}>{photo}</button></li>)}</ul>
}
