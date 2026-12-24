import { act, fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { EditorView } from '@codemirror/view'
import { createContext, StrictMode, useContext, useState, type ComponentType } from 'react'
import { createRoot } from 'react-dom/client'
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest'
import { SightingsMap as Map1 } from './samples/map-1'
import { SightingsMap as Map2 } from './samples/map-2'
import { MarksMap } from './samples/map-basic'
import { ClubMap as CleanupRight } from './samples/mistake-cleanup-right'
import { ClubMap as CleanupWrong } from './samples/mistake-cleanup-wrong'
import { ClubRules as RulesRight } from './samples/mistake-details-right'
import { ClubRules as RulesWrong } from './samples/mistake-details-wrong'
import { ClubMap as EchoRight } from './samples/mistake-echo-right'
import { ClubMap as EchoWrong } from './samples/mistake-echo-wrong'
import { ClubMap as LoadingRight } from './samples/mistake-loading-right'
import { ClubMap as LoadingWrong } from './samples/mistake-loading-wrong'
import { SightingsPage as OnlyRight } from './samples/mistake-only-right'
import { SightingsPage as OnlyWrong } from './samples/mistake-only-wrong'
import { ClubMap as OptionsRight } from './samples/mistake-options-right'
import { ClubMap as OptionsWrong } from './samples/mistake-options-wrong'
import { NoteEditor } from './samples/note-editor'
import { PopupMap } from './samples/popup-map'
import { ClubMap as ClassQuestion } from './samples/question-class'
import { DateField } from './samples/question-date'
import { addSighting, firstSightings } from './samples/sightings'
import { SightingsMap } from './samples/sightings-map'
import { TileMap } from './samples/tile-map'

beforeEach(() => { vi.useFakeTimers() })
afterEach(() => { vi.useRealTimers() })
const quiet = () => vi.spyOn(console, 'error').mockImplementation(() => {})
const ready = () => act(() => vi.advanceTimersByTime(300))
const press = (name: string) => fireEvent.click(screen.getByRole('button', { name }))
const left = (label: string) => screen.getByText(`● ${label}`).style.left

type AnyMap = ComponentType<{ sightings: typeof firstSightings; onSelect: (id: string) => void }>
/** A page that passes an inline function, as pages do. */
function pageWith(Map: AnyMap) {
  return function Page() {
    const [sightings, setSightings] = useState(firstSightings)
    const [selected, setSelected] = useState('nobody')
    return <><Map sightings={sightings} onSelect={(id) => setSelected(`${id} of ${sightings.length}`)} /><button onClick={() => setSightings(addSighting)}>Report</button><p>Chosen: {selected}</p></>
  }
}

describe('zoom in, click on the heron, report a swift', () => {
  const play = (Map: AnyMap) => {
    const Page = pageWith(Map)
    render(<StrictMode><Page /></StrictMode>)
    const first = left('Heron')
    press('Zoom in')
    fireEvent.click(screen.getByText('● Heron'))
    const kept = left('Heron') !== first
    press('Report')
    return { kept, swift: screen.queryByText('● Swift') !== null }
  }
  test('drawn again, the map loses its zoom', () => expect(play(Map1)).toEqual({ kept: false, swift: true }))
  test('drawn once, it never shows the swift', () => expect(play(Map2)).toEqual({ kept: true, swift: false }))
  test('with an effect for each job, both are right, and the listener is up to date', () => {
    expect(play(SightingsMap)).toEqual({ kept: true, swift: true })
    fireEvent.click(screen.getByText('● Swift'))
    expect(screen.getByText('Chosen: swift of 4')).toBeInTheDocument()
  })
})

test('the basic map adds and removes marks, and keeps the others', () => {
  const { rerender, container, unmount } = render(<MarksMap marks={firstSightings} />)
  const owl = screen.getByText('● Owl')
  rerender(<MarksMap marks={firstSightings.slice(1)} />)
  expect(screen.queryByText('● Heron')).not.toBeInTheDocument()
  expect(screen.getByText('● Owl')).toBe(owl)
  const box = container.querySelector('.has-map')!
  unmount()
  expect(box.childElementCount).toBe(0)
})

const Language = createContext('none')
test('the popup of the library holds React content, with the context and the events of the page', () => {
  function Card({ name }: { name: string }) { return <button>{name} in {useContext(Language)}</button> }
  const heard: string[] = []
  const page = (open: string | null) => (
    <StrictMode><Language value="English"><div onClick={() => heard.push('page')}>
      <PopupMap sightings={firstSightings} open={open}>{open && <Card name={open} />}</PopupMap>
    </div></Language></StrictMode>
  )
  const error = quiet()
  const { rerender, unmount, container } = render(page('heron'))
  expect(screen.queryByText('heron in English')).not.toBeInTheDocument()
  ready()
  const card = screen.getByRole('button', { name: 'heron in English' })
  expect(container.querySelector('.has-map')!.contains(card)).toBe(true)
  fireEvent.click(card)
  expect(heard).toEqual(['page'])
  rerender(page('owl'))
  expect(screen.getByRole('button', { name: 'owl in English' })).toBeInTheDocument()
  expect(screen.queryByText('heron in English')).not.toBeInTheDocument()
  rerender(page(null))
  expect(screen.queryByText(/in English/)).not.toBeInTheDocument()
  rerender(page('wren'))
  unmount()
  expect(error).not.toHaveBeenCalled()
  // A root of its own gets no context.
  const box = document.createElement('div'), root = createRoot(box)
  act(() => root.render(<Card name="owl" />))
  expect(box).toHaveTextContent('owl in none')
  act(() => root.unmount())
})

test('CodeMirror: both sides change the text, and the page hears only what the person wrote', () => {
  const heard: string[] = []
  function Page() {
    const [text, setText] = useState('A heron')
    return <><NoteEditor value={text} onChange={(next) => { heard.push(next); setText(next) }} /><button onClick={() => setText('')}>Clear</button><p>Saved: {text}</p></>
  }
  const { unmount, container } = render(<StrictMode><Page /></StrictMode>)
  const editor = () => screen.getByRole('textbox', { name: 'Note' })
  expect(editor()).toHaveTextContent('A heron')
  act(() => EditorView.findFromDOM(editor())!.dispatch({ changes: { from: 7, insert: ' at 7' } }))
  expect(screen.getByText('Saved: A heron at 7')).toBeInTheDocument()
  press('Clear')
  expect(editor()).toHaveTextContent(/^$/)
  expect(heard).toEqual(['A heron at 7'])
  unmount()
  expect(container).toBeEmptyDOMElement()
})

describe('mistakes', () => {
  test('a message inside the box stops the page; beside it, it goes', () => {
    quiet()
    render(<LoadingWrong />)
    expect(screen.queryByText('Loading the map…')).not.toBeInTheDocument()
    expect(ready).toThrow('The node to be removed is not a child of this node')
    render(<LoadingRight />)
    expect(screen.getByText('Loading the map…')).toBeInTheDocument()
    ready()
    expect(screen.queryByText('Loading the map…')).not.toBeInTheDocument()
  })
  test('without a cleanup, Strict Mode finds the map twice', () => {
    quiet()
    expect(() => render(<StrictMode><CleanupWrong /></StrictMode>)).toThrow('This box already has a map.')
    render(<StrictMode><CleanupRight /></StrictMode>)
    expect(screen.getAllByRole('button', { name: 'Zoom in' })).toHaveLength(1)
  })
  test('the echo goes round without end; listening does not', () => {
    quiet()
    const real = TileMap.prototype.setView
    const setView = vi.spyOn(TileMap.prototype, 'setView').mockImplementation(function (this: TileMap, view) {
      if (setView.mock.calls.length > 200) throw new Error('round and round')
      real.call(this, view)
    })
    expect(() => render(<EchoWrong />)).toThrow('round and round')
    setView.mockClear()
    render(<EchoRight />)
    press('Zoom in')
    expect(screen.getByText(/Zoom: 2/)).toBeInTheDocument()
    press('Show all')
    expect(screen.getByText(/Zoom: 1/)).toBeInTheDocument()
    expect(setView).toHaveBeenCalledTimes(2)
  })
  test('a new object of options makes a new map', () => {
    const destroy = vi.spyOn(TileMap.prototype, 'destroy')
    render(<OptionsWrong members={3} />).rerender(<OptionsWrong members={4} />)
    expect(destroy).toHaveBeenCalledTimes(1)
    destroy.mockClear()
    render(<OptionsRight members={3} />).rerender(<OptionsRight members={4} />)
    expect(destroy).not.toHaveBeenCalled()
  })
  test('the birds on the map cannot be reached with Tab; those in the list can', async () => {
    vi.useRealTimers()
    const user = userEvent.setup()
    const reached = async () => {
      const names: string[] = []
      for (let n = 0; n < 8; n++) { await user.tab(); if (document.activeElement !== document.body) names.push(document.activeElement!.textContent) }
      return names
    }
    const { unmount } = render(<OnlyWrong />)
    expect((await reached()).join()).not.toMatch(/Heron|Owl|Wren/)
    unmount()
    render(<OnlyRight />)
    expect(await reached()).toEqual(expect.arrayContaining(['Heron', 'Owl', 'Wren']))
    await user.click(screen.getByRole('button', { name: 'Owl' }))
    expect(screen.getByRole('status')).toHaveTextContent('In the old barn')
  })
  test('the folding button says nothing about being open; details needs no code', () => {
    render(<RulesWrong />)
    const part = screen.getByText('Keep your distance from nests.')
    expect(part).not.toBeVisible()
    press('Rules of the club')
    expect(part).toBeVisible()
    expect(screen.getByRole('button')).not.toHaveAttribute('aria-expanded')
    render(<RulesRight />)
    expect(screen.getByRole('group')).toHaveProperty('open', false)
  })
})

test('questions: the class is lost, and the framed field stops the page', () => {
  const { container } = render(<ClassQuestion />)
  expect(container.firstElementChild).toHaveClass('map', 'has-map')
  press('Wide')
  expect(container.firstElementChild!.className).toBe('map wide')
  quiet()
  const Form = ({ open, own }: { open: boolean; own?: boolean }) => <form>{open && (own ? <div><DateField /></div> : <DateField />)}</form>
  expect(() => render(<Form open />).rerender(<Form open={false} />)).toThrow('not a child of this node')
  expect(() => render(<Form open own />).rerender(<Form open={false} own />)).not.toThrow()
})
