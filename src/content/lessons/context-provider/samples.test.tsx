import { fireEvent, render, screen, within } from '@testing-library/react'
import { describe, expect, test, vi } from 'vitest'
import { App as Basic } from './samples/basic'
import { App as Starter } from './samples/challenge/starter/app'
import { App as Dashboard } from './samples/dashboard'
import { App as Dashboard1 } from './samples/dashboard-1'
import { App as Dashboard2 } from './samples/dashboard-2'
import { App as Dashboard3 } from './samples/dashboard-3'
import { Page as ChildrenRight } from './samples/mistake-children-right'
import { Page as ChildrenWrong } from './samples/mistake-children-wrong'
import { App as InPlaceRight } from './samples/mistake-in-place-right'
import { App as InPlaceWrong } from './samples/mistake-in-place-wrong'
import { Report as OwnRight } from './samples/mistake-own-right'
import { Report as OwnWrong } from './samples/mistake-own-wrong'
import { UnitSwitch as PressedRight } from './samples/mistake-pressed-right'
import { UnitSwitch as PressedWrong } from './samples/mistake-pressed-wrong'
import { App as TopRight } from './samples/mistake-top-right'
import { App as TopWrong } from './samples/mistake-top-wrong'
import { App as QuestionAppState } from './samples/question-app-state'
import { Page as Nearest } from './samples/question-nearest'
import { App as Recap } from './samples/recap'
import { Report } from './samples/report'
import { App as StateInApp } from './samples/state-in-app'
import { Temperature } from './samples/temperature'
import { UnitContext, UnitProvider, useSetUnit } from './samples/units'
import { format } from './samples/weather'

const click = (name: string) => fireEvent.click(screen.getByRole('button', { name }))
const city = (name: string) => screen.getByRole('region', { name })
const paragraphs = () => screen.getAllByRole('paragraph').map((p) => p.textContent)

describe('the problem', () => {
  test('the conversion', () => {
    expect([format(4, 'fahrenheit'), format(18, 'fahrenheit'), format(6, 'fahrenheit'), format(21, 'fahrenheit')]).toEqual(['39 °F', '64 °F', '43 °F', '70 °F'])
  })
  test.each([['1', Dashboard1], ['2', Dashboard2]])('%s: every temperature follows, through every layer', (_, App) => {
    render(<App />)
    click('Show in °F')
    expect(city('Oslo')).toHaveTextContent('39 °F')
    expect(city('Lisbon')).toHaveTextContent('64 °F')
  })
  test('3: the new forecast was not given the unit', () => {
    render(<Dashboard3 />)
    click('Show in °F')
    expect(city('Oslo')).toHaveTextContent('39 °F')
    expect(city('Oslo')).toHaveTextContent('Tomorrow: 6 °C')
  })
})

describe('implementations', () => {
  test('a provider far up reaches the temperatures', () => {
    render(<Basic />)
    expect(city('Lisbon')).toHaveTextContent('64 °F')
  })
  test('state in App works too', () => {
    render(<StateInApp />)
    click('Show in °F')
    expect(city('Oslo')).toHaveTextContent('39 °F')
    click('Show in °C')
    expect(city('Oslo')).toHaveTextContent('4 °C')
  })
  test('the recommended page switches back and forth', () => {
    render(<Dashboard />)
    click('Show in °F')
    click('Show in °C')
    expect(city('Lisbon')).toHaveTextContent('18 °C')
  })
  test('without a provider, a temperature is in Celsius, and changing it is an error', () => {
    render(<Temperature celsius={18} />)
    expect(screen.getByText('18 °C')).toBeVisible()
    function Change() {
      useSetUnit()
      return null
    }
    vi.spyOn(console, 'error').mockImplementation(() => {})
    expect(() => render(<Change />)).toThrow('useSetUnit needs a <UnitProvider> above it.')
  })
  test('a unit that the caller names wins over the context', () => {
    render(<UnitContext value="fahrenheit"><Temperature celsius={18} /><Temperature celsius={18} unit="celsius" /></UnitContext>)
    expect(paragraphs()).toEqual(['64 °F', '18 °C'])
  })
  test('the report stays in Celsius inside a page in Fahrenheit', () => {
    render(<UnitContext value="fahrenheit"><Report /><Temperature celsius={4} /></UnitContext>)
    expect(within(screen.getByRole('region', { name: 'Report' })).getAllByRole('paragraph').map((p) => p.textContent)).toEqual(['4 °C', '18 °C'])
    expect(paragraphs().at(-1)).toBe('39 °F')
  })
  test('the recap works', () => {
    render(<Recap />)
    expect(screen.getByText('18 °C')).toBeVisible()
    click('Show in °F')
    expect(screen.getByText('64 °F')).toBeVisible()
  })
  test('the challenge starts in English, and forgets the footer', () => {
    render(<Starter />)
    click('Deutsch')
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Willkommen')
    expect(screen.getByRole('contentinfo')).toHaveTextContent('Open every day')
  })
})

describe('mistakes', () => {
  test('a component reads the value above its own provider', () => {
    const { unmount } = render(<OwnWrong />)
    expect(screen.getByRole('heading')).toHaveTextContent('Report in °C')
    expect(screen.getByText('64 °F')).toBeVisible()
    unmount()
    render(<OwnRight />)
    expect(screen.getByRole('heading')).toHaveTextContent('Report in °F')
  })
  test.each([['a changed object shows nothing', InPlaceWrong, '18 °C'], ['state shows the change', InPlaceRight, '64 °F']])('%s', (_, App, text) => {
    render(<App />)
    click('Show in °F')
    expect(screen.getByText(text)).toBeVisible()
  })
  test('children do the same work without a context', () => {
    render(<><ChildrenWrong name="Ada" /><ChildrenRight name="Ada" /></>)
    expect(screen.getAllByText('Signed in as Ada')).toHaveLength(2)
  })
  test.each([['state in App draws the chart again', TopWrong, 2], ['state in a provider does not', TopRight, 1]])('%s', (_, App, times) => {
    const draw = vi.fn()
    render(<App draw={draw} />)
    click('Show in °F')
    expect(screen.getByText('64 °F')).toBeVisible()
    expect(draw).toHaveBeenCalledTimes(times)
  })
  test('only the better switch says which unit is on', () => {
    const { unmount } = render(<UnitProvider><PressedWrong /></UnitProvider>)
    expect(screen.queryAllByRole('button', { pressed: true })).toHaveLength(0)
    unmount()
    render(<UnitProvider><PressedRight /></UnitProvider>)
    click('°F')
    expect(screen.getByRole('button', { pressed: true })).toHaveTextContent('°F')
    expect(screen.getByRole('group', { name: 'Temperature unit' })).toBeVisible()
  })
})

describe('the questions are right', () => {
  test('the nearest provider wins, and without one the default does', () => {
    render(<Nearest />)
    expect(paragraphs()).toEqual(['20 °C', '68 °F', '20 °C'])
  })
  test('the page of the question works', () => {
    render(<QuestionAppState />)
    click('Show in °F')
    expect(screen.getByText('39 °F')).toBeVisible()
  })
})
