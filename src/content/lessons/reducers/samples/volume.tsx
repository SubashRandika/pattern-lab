import { useReducer } from 'react'

type Volume = { level: number; muted: boolean }
type Action = { type: 'raised' } | { type: 'lowered' } | { type: 'muted' }

function volumeReducer(volume: Volume, action: Action): Volume {
  switch (action.type) {
    case 'raised':
      return { level: Math.min(volume.level + 1, 10), muted: false }
    case 'lowered':
      return { ...volume, level: Math.max(volume.level - 1, 0) }
    case 'muted':
      return { ...volume, muted: !volume.muted }
  }
}

export function VolumeControl() {
  const [volume, dispatch] = useReducer(volumeReducer, { level: 5, muted: false })

  return (
    <>
      <p>Volume: {volume.muted ? 'muted' : volume.level}</p>
      <button onClick={() => dispatch({ type: 'lowered' })}>Quieter</button>
      <button onClick={() => dispatch({ type: 'raised' })}>Louder</button>
      <button aria-pressed={volume.muted} onClick={() => dispatch({ type: 'muted' })}>Mute</button>
    </>
  )
}
