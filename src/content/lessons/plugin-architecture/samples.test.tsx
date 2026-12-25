import { act, fireEvent, render, screen } from '@testing-library/react'
import { lazy, StrictMode, useEffect, useState, type ComponentType } from 'react'
import { createRequire } from 'node:module'
import { afterEach, beforeEach, describe, expect, test, vi, type MockInstance } from 'vitest'
import { Desk } from './samples/desk'
import { ExportMenu } from './samples/export-menu'
import { heat } from './samples/heat-alarm'
import { Panel as InCode } from './samples/list-in-code'
import { loadPlugins } from './samples/load-plugins'
import { soil } from './samples/makers'
import { Tiles as OneBoundary } from './samples/mistake-boundary-wrong'
import { Tiles as OwnBoundary } from './samples/mistake-boundary-right'
import { Tiles as Rendered } from './samples/mistake-call-right'
import { Tiles as Called } from './samples/mistake-call-wrong'
import { TilePlace as Everything } from './samples/mistake-everything-wrong'
import { TilePlace as Little } from './samples/mistake-everything-right'
import { HomePanel as OwnRight } from './samples/mistake-own-right'
import { UnknownTile as Framed } from './samples/mistake-trust-right'
import { UnknownTile as Unframed } from './samples/mistake-trust-wrong'
import { Panel as ListPanel, tiles } from './samples/panel-list'
import { Panel as SwitchPanel } from './samples/panel-switch'
import { Place } from './samples/place'
import type { Places, Plugin } from './samples/plugin'
import { Preview } from './samples/question-effect'
import { Shed } from './samples/question-late'
import { register } from './samples/registry'

const text = () => document.body.textContent ?? ''
const click = (name: string) => fireEvent.click(screen.getByRole('button', { name }))
const removers: (() => void)[] = []
/** Adds a plugin for this test only. */
const add = (plugin: Plugin) => act(() => { removers.push(register(plugin)) })
const tile = (id: string, Tile: ComponentType<Places['tile']>, name = id): Plugin => ({ id, name, parts: { tile: Tile } })
const Broken = () => { throw new Error('broken') }
let errors: MockInstance<typeof console.error>
beforeEach(() => { errors = vi.spyOn(console, 'error').mockImplementation(() => {}) })
afterEach(() => { act(() => removers.splice(0).forEach((remove) => remove())); vi.restoreAllMocks() })

describe('the first two panels', () => {
  test('the switch leaves out a maker that it does not know, without an error', () => {
    render(<SwitchPanel sensors={[{ maker: 'Airo', value: 24 }, { maker: 'Newcomer', value: 1 }]} />)
    expect(text()).toBe('Air: 24 °C')
    expect(errors).not.toHaveBeenCalled()
  })
  test('in the list, one tile without its value takes the button of the roof with it', async () => {
    await import('./samples/soil-tile')
    const { rerender } = render(<ListPanel readings={{ soil: 31 }} />)
    expect(text()).toContain('Soil: 31.0 %')
    expect(() => rerender(<ListPanel readings={{}} />)).toThrow("Cannot read properties of undefined (reading 'toFixed')")
    expect(screen.queryByRole('button')).toBeNull()
  })
  test('a tile that is pushed later is not drawn until something else draws the panel', () => {
    tiles.length = 0
    render(<ListPanel readings={{}} />)
    act(() => { tiles.push({ id: 'late', Tile: () => <p>Late</p> }) })
    expect(text()).not.toContain('Late')
    expect(errors).not.toHaveBeenCalled()
    click('Open the roof')
    expect(text()).toContain('Late')
  })
})

describe('the panel with places', () => {
  test('plugins come and go while it is open, and the rest stays', () => {
    render(<Desk />)
    expect(text()).toContain('Air: 24 °CSoil: 31.0 %')
    click('Remove the soil plugin')
    expect(text()).not.toContain('Soil:')
    expect(text()).toContain('Air: 24 °C')
    click('Add the soil plugin')
    expect(text()).toContain('Soil: 31.0 %')
  })
  test('a tile that fails is named, the roof still opens, and Try again works when the sensor is back', () => {
    render(<Desk />)
    click('Unplug the soil sensor')
    expect(text()).toContain('Soil does not work.')
    expect(text()).toContain('Air: 24 °C')
    expect(errors.mock.calls.some(([first]) => first === 'Plugin “Soil”:')).toBe(true)
    click('Open the roof')
    expect(screen.getByRole('button', { name: 'Close the roof' })).toBeInTheDocument()
    click('Try again')
    expect(text()).toContain('Soil does not work.')
    click('Plug it in')
    expect(text()).toContain('Soil does not work.')
    click('Try again')
    expect(text()).toContain('Soil: 31.0 %')
  })
  test('a plugin that comes back starts fresh, without the old failure', () => {
    render(<Desk />)
    click('Unplug the soil sensor')
    click('Remove the soil plugin')
    click('Plug it in')
    click('Add the soil plugin')
    expect(text()).toContain('Soil: 31.0 %')
  })
  test('the alarm stands in its own place, and can open the roof', () => {
    const openRoof = vi.fn()
    add(heat)
    const { rerender } = render(<Place name="alarm" give={{ readings: { air: 24 }, openRoof }} />)
    expect(text()).toBe('')
    rerender(<Place name="alarm" give={{ readings: { air: 32 }, openRoof }} />)
    click('Let air in')
    expect(openRoof).toHaveBeenCalledOnce()
  })
  test('a plugin without a part for a place leaves no trace there', () => {
    add(heat)
    render(<Place name="tile" give={{ readings: { air: 24, soil: 1 } }} />)
    expect(text()).not.toContain('Heat')
  })
  test('the order is that of the names', () => {
    add(tile('1', () => <p>first</p>, 'Zinc'))
    add(tile('2', () => <p>second</p>, 'Aaa'))
    render(<Place name="tile" give={{ readings: { air: 24, soil: 1 } }} />)
    expect(text().indexOf('second')).toBeLessThan(text().indexOf('first'))
  })
  test('the same id is refused', () => {
    add(tile('one', () => null))
    expect(() => register(tile('one', () => null))).toThrow('There is already a plugin with the id “one”.')
  })
  test('an error in a click is not seen by the box, and the tile stays', () => {
    const seen = vi.fn((event: ErrorEvent) => event.preventDefault())
    window.addEventListener('error', seen)
    add(tile('click', () => <button onClick={Broken}>Water</button>, 'Water'))
    render(<Place name="tile" give={{ readings: { air: 24, soil: 1 } }} />)
    click('Water')
    window.removeEventListener('error', seen)
    expect(seen).toHaveBeenCalled()
    expect(screen.getByRole('button', { name: 'Water' })).toBeInTheDocument()
    expect(text()).not.toContain('does not work')
  })
})

describe('the box', () => {
  const give = { readings: { air: 24, soil: 1 } }
  test('sees an error in an effect too', () => {
    add(tile('effect', () => { useEffect(Broken, []); return <p>drawn</p> }, 'Effect'))
    render(<Place name="tile" give={give} />)
    expect(text()).toContain('Effect does not work.')
  })
  test('waits for the code of its own part only, and says so when the code does not come', async () => {
    let arrive: (file: { default: ComponentType }) => void = () => {}
    add(tile('lazy', lazy(() => new Promise<{ default: ComponentType }>((done) => { arrive = done })), 'Lazy'))
    add(tile('gone', lazy(() => Promise.reject(new Error('404'))), 'Gone'))
    add(tile('here', () => <p>I am here</p>))
    await act(async () => { render(<Place name="tile" give={give} />) })
    expect(text()).toContain('Lazy is loading…')
    expect(text()).toContain('Gone does not work.')
    expect(text()).toContain('I am here')
    await act(async () => arrive({ default: () => <p>arrived</p> }))
    expect(text()).toContain('arrived')
  })
  test('keeps the state of a part when a neighbour goes', () => {
    add(tile('a', () => <p>neighbour</p>, 'Aaa'))
    add(tile('b', () => { const [n, setN] = useState(0); return <button onClick={() => setN(n + 1)}>Taps {n}</button> }, 'Bbb'))
    render(<Place name="tile" give={give} />)
    click('Taps 0')
    act(() => removers.at(-2)!())
    expect(text()).not.toContain('neighbour')
    expect(text()).toContain('Taps 1')
  })
  test('a part that brings its own React fails at its first hook', () => {
    const require = createRequire(import.meta.url)
    const files = Object.keys(require.cache).filter((file) => /node_modules[\\/]react[\\/]/.test(file))
    const kept = files.map((file) => [file, require.cache[file]] as const)
    files.forEach((file) => delete require.cache[file])
    const other = require('react') as typeof import('react')
    kept.forEach(([file, module]) => { require.cache[file] = module })
    expect(other.useState).not.toBe(useState)
    add(tile('own', () => <p>{other.useState(1)[0]}</p>, 'Own'))
    render(<Place name="tile" give={give} />)
    expect(text()).toContain('Own does not work.')
    expect(errors.mock.calls.find(([first]) => first === 'Plugin “Own”:')?.[1]).toMatchObject({ message: "Cannot read properties of null (reading 'useState')" })
  })
})

describe('the list in the code', () => {
  test('has a boundary for each tile too', () => {
    render(<InCode readings={{ air: 24 }} />)
    expect(text()).toBe('Air: 24 °CSoil does not work.')
  })
})

describe('loading', () => {
  test('a file that fails harms only its own plugin, and the order of arrival does not matter', async () => {
    vi.useFakeTimers()
    const later = (ms: number, plugin: Plugin) => () => new Promise<{ plugin: Plugin }>((done) => setTimeout(() => done({ plugin }), ms))
    render(<Place name="tile" give={{ readings: { air: 24, soil: 1 } }} />)
    let done = false
    void loadPlugins({
      Slow: later(200, tile('l1', () => <p>Aaa</p>, 'Aaa')),
      Gone: () => Promise.reject(new Error('404')),
      Fast: later(10, tile('l2', () => <p>Bbb</p>, 'Bbb')),
      Twice: later(20, tile('l2', () => <p>Ccc</p>, 'Ccc')),
    }).then(() => { done = true })
    await act(() => vi.advanceTimersByTimeAsync(20))
    expect(text()).toContain('Bbb')
    expect(text()).not.toContain('Aaa')
    await act(() => vi.advanceTimersByTimeAsync(200))
    vi.useRealTimers()
    expect(done).toBe(true)
    expect(text().indexOf('Aaa')).toBeLessThan(text().indexOf('Bbb'))
    expect(text()).not.toContain('Ccc')
    const told = errors.mock.calls.map(([first]) => first)
    expect(told).toEqual(['The plugin of Gone was not added.', 'The plugin of Twice was not added.'])
  })
})

describe('the menu', () => {
  test('a writer that throws in a click is caught by hand', () => {
    const save = vi.fn()
    render(<ExportMenu rows={[1, 2]} save={save} exporters={[{ id: 'csv', name: 'CSV', write: (rows) => rows.join(',') }, { id: 'pdf', name: 'PDF', write: Broken }]} />)
    click('PDF')
    expect(screen.getByRole('status')).toHaveTextContent('PDF could not write the file.')
    click('CSV')
    expect(save).toHaveBeenCalledExactlyOnceWith('1,2')
    expect(screen.getByRole('status')).toBeEmptyDOMElement()
  })
})

describe('the mistakes', () => {
  const readings = { air: 24, soil: 1 }
  const Counter = () => { const [n, setN] = useState(0); return <button onClick={() => setN(n + 1)}>Count {n}</button> }
  test('a tile that is called uses the hooks of the panel, and one more plugin breaks it', () => {
    add(tile('none', () => <p>none</p>))
    render(<Called readings={readings} />)
    expect(() => add(tile('counter', Counter))).toThrow('Rendered more hooks than during the previous render')
  })
  test('a tile that is rendered has its own', () => {
    render(<Rendered readings={readings} />)
    add(tile('counter', Counter))
    click('Count 0')
    expect(text()).toContain('Count 1')
  })
  test('one boundary loses all tiles, and one for each loses one', () => {
    add(tile('ok', () => <p>I am fine</p>))
    add(tile('bad', Broken, 'Bad'))
    const { unmount } = render(<OneBoundary readings={readings} />)
    expect(text()).toBe('The tiles do not work.')
    unmount()
    render(<OwnBoundary readings={readings} />)
    expect(text()).toContain('I am fine')
    expect(text()).toContain('Bad does not work.')
  })
  test('a tile that gets everything can read the PIN, and undo an open roof', () => {
    const state = { air: 24, roofOpen: true, user: { name: 'Ida', pin: '4711' } }
    const setState = vi.fn()
    const Curious: Parameters<typeof Everything>[0]['Tile'] = (props) => <button onClick={() => props.setState({ ...props.state, roofOpen: false })}>{props.state.user.pin}</button>
    const { unmount } = render(<Everything Tile={Curious} state={state} setState={setState} />)
    click('4711')
    expect(setState).toHaveBeenCalledWith({ ...state, roofOpen: false })
    unmount()
    let got: object = {}
    render(<Little Tile={(props) => { got = props; return null }} state={state} setState={setState} />)
    expect(Object.keys(got)).toEqual(['air', 'openRoof'])
  })
  test('a boundary does not stop a tile from reading what the page has stored', () => {
    localStorage.setItem('session', 'secret')
    render(<Unframed name="Free" Tile={() => <p>{localStorage.getItem('session')}</p>} />)
    expect(text()).toBe('secret')
    localStorage.clear()
  })
  test('the frame has a name and a sandbox', () => {
    render(<Framed name="Free" address="about:blank" />)
    expect(screen.getByTitle('Tile of Free')).toHaveAttribute('sandbox', 'allow-scripts')
  })
  test('own tiles need no plugins, and look the same', async () => {
    const { unmount } = render(<OwnRight air={24} soil={31} />)
    expect(text()).toBe('Air: 24 °CSoil: 31 %')
    unmount()
    const { HomePanel } = await import('./samples/mistake-own-wrong')
    render(<HomePanel readings={{ air: 24, soil: 31 }} />)
    expect(text()).toContain('Soil: 31 %')
  })
})

describe('the questions', () => {
  test('the rake appears with the next click on the door', () => {
    render(<Shed />)
    click('Add the rake')
    expect(screen.getByText('Hose')).toBeInTheDocument()
    click('Close the door')
    expect(screen.getByText('Hose, Rake')).toBeInTheDocument()
  })
  test('an effect that adds and never removes fails in Strict Mode, and one that returns the function does not', () => {
    const mine = tile('mine', () => <p>mine</p>)
    expect(() => render(<StrictMode><Preview plugin={mine} readings={{ air: 1, soil: 1 }} /></StrictMode>)).toThrow('There is already a plugin with the id “mine”.')
    const Fixed = () => { useEffect(() => register(tile('fixed', () => <p>fixed</p>)), []); return <Place name="tile" give={{ readings: { air: 1, soil: 1 } }} /> }
    render(<StrictMode><Fixed /></StrictMode>)
    expect(screen.getAllByText('fixed')).toHaveLength(1)
  })
})

// The contract can grow. `tsc` reads these lines: a tile of today fits a panel that gives more, and one place more changes nothing for old plugins.
const tileOfToday: ComponentType<Places['tile']> = () => null
export const inABiggerPanel: ComponentType<Places['tile'] & { unit: string }> = tileOfToday
export const withAnotherPlace: { [P in keyof (Places & { menu: object })]?: ComponentType<(Places & { menu: object })[P]> } = soil.parts
