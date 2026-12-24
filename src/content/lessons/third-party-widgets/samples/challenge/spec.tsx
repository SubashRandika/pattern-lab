import { StrictMode, useState } from 'react'
import type { Check, CheckTools } from '@/content/challenge'
import type * as Solution from './solution/song-box'

type Fake = { box: HTMLElement; loaded: string[]; speeds: number[]; end: () => void; destroyed: boolean }

export default function checks({ SongBox }: typeof Solution): Check[] {
  /** A page with one song box, and a player that notes what is asked of it. */
  function setUp(t: CheckTools, strict = false) {
    const players: Fake[] = [], ended: string[] = []
    const makePlayer = (box: HTMLElement): Solution.Player => {
      const fake: Fake = { box, loaded: [], speeds: [], end: () => {}, destroyed: false }
      players.push(fake)
      const line = document.createElement('p')
      line.textContent = 'The player'
      box.replaceChildren(line)
      return {
        load: (song) => { fake.loaded.push(song) },
        setSpeed: (speed) => { fake.speeds.push(speed) },
        onEnd: (listener) => { fake.end = listener },
        destroy: () => { fake.destroyed = true; box.replaceChildren() },
      }
    }
    function Page() {
      const [song, setSong] = useState('robin')
      const [speed, setSpeed] = useState(1)
      const [open, setOpen] = useState(true)
      return (
        <>
          {open && <SongBox song={song} speed={speed} onEnd={() => { ended.push(song) }} makePlayer={makePlayer} />}
          <button onClick={() => setSong('wren')}>Change the song</button>
          <button onClick={() => setSpeed(2)}>Change the speed</button>
          <button onClick={() => setOpen(false)}>Leave</button>
        </>
      )
    }
    t.render(strict ? <StrictMode><Page /></StrictMode> : <Page />)
    const press = (name: string) => t.user.click(t.screen.getByRole('button', { name }))
    return { players, ended, press, alive: () => players.filter((p) => !p.destroyed), last: () => players.at(-1) }
  }

  return [
    {
      name: 'It makes one player, with the song and the speed',
      async run(t) {
        const { players } = setUp(t)
        t.expect(players.length === 1, `One song box made ${players.length} players.`)
        t.expect(players[0]!.loaded.join() === 'robin' && players[0]!.speeds.at(-1) === 1, `The player should have robin at speed 1. It got ${players[0]!.loaded.join() || 'no song'} at speed ${players[0]!.speeds.at(-1) ?? 'none'}.`)
      },
    },
    {
      name: 'A new speed does not start the song again',
      async run(t) {
        const { players, press, last } = setUp(t)
        await press('Change the speed')
        t.expect(last()?.speeds.at(-1) === 2, 'The player did not get the new speed.')
        const loads = players.flatMap((p) => p.loaded).length
        t.expect(loads === 1, `The song was loaded ${loads} times, so it started again.`)
      },
    },
    {
      name: 'A new song goes to the same player',
      async run(t) {
        const { players, press, last } = setUp(t)
        await press('Change the song')
        t.expect(last()?.loaded.at(-1) === 'wren', 'The player did not get the new song.')
        t.expect(players.length === 1, `The new song made another player: there were ${players.length}.`)
      },
    },
    {
      name: 'When a song ends, the newest onEnd is called, once',
      async run(t) {
        const { players, ended, press } = setUp(t)
        await press('Change the song')
        players[0]!.end()
        t.expect(ended.join() === 'wren', `The song of the wren ended, and onEnd ran for: ${ended.join() || 'nothing'}.`)
      },
    },
    {
      name: 'When it leaves, no player goes on',
      async run(t) {
        const { players, press, alive } = setUp(t)
        t.expect(players.length > 0, 'No player was made.')
        await press('Leave')
        t.expect(alive().length === 0, 'The song box is gone, and a player goes on. Call destroy().')
      },
    },
    {
      name: 'In Strict Mode, exactly one player works in the end',
      async run(t) {
        const { alive } = setUp(t, true)
        t.expect(alive().length === 1, `Strict Mode starts, stops and starts again. ${alive().length} players are left.`)
        t.expect(alive()[0]!.loaded.at(-1) === 'robin', 'The player that is left has no song.')
      },
    },
    {
      name: 'The title and the player are both there after a new song',
      async run(t) {
        const { press } = setUp(t)
        const there = (text: RegExp) => t.screen.queryAllByText(text).length > 0
        await press('Change the song')
        t.expect(there(/Song of the wren/), 'The page does not show “Song of the wren”.')
        t.expect(there(/The player/), 'React and the player used the same element, and what the player drew is gone.')
      },
    },
  ]
}
