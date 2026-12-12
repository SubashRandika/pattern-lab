export function Frame({ log }: { log: (what: string) => void }) {
  return (
    <div onClick={() => log('frame')}>
      <p onClick={() => log('photo')}>
        <button onClick={() => log('button')}>Like</button>
      </p>
    </div>
  )
}
