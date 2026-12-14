import type { Song } from './songs'

export type Player = { queue: Song[]; currentId: string | null; playing: boolean }

export type Action =
  | { type: 'toggled' }
  | { type: 'skipped' }
  | { type: 'ended' }
  | { type: 'chosen'; id: string }
  | { type: 'removed'; id: string }

const after = (queue: Song[], id: string | null) => queue[queue.findIndex((song) => song.id === id) + 1]

export function createPlayer(queue: Song[]): Player {
  return { queue, currentId: queue[0]?.id ?? null, playing: false }
}

export function playerReducer(state: Player, action: Action): Player {
  switch (action.type) {
    case 'toggled':
      return { ...state, playing: !state.playing }
    case 'skipped': {
      const next = after(state.queue, state.currentId) ?? state.queue[0]
      return { ...state, currentId: next?.id ?? null }
    }
    case 'ended': {
      const next = after(state.queue, state.currentId)
      return next ? { ...state, currentId: next.id } : { ...state, playing: false }
    }
    case 'chosen':
      if (action.id === state.currentId && state.playing) return state
      return { ...state, currentId: action.id, playing: true }
    case 'removed': {
      const queue = state.queue.filter((song) => song.id !== action.id)
      if (action.id !== state.currentId) return { ...state, queue }
      const next = after(state.queue, action.id)
      return { queue, currentId: next?.id ?? null, playing: state.playing && next !== undefined }
    }
  }
}
