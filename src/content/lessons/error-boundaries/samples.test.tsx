import { fireEvent, render, screen } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest'
import { ParcelPage as Basic } from './samples/basic'
import { ParcelPage as Parcel1 } from './samples/parcel-1'
import { ParcelPage as Parcel2 } from './samples/parcel-2'
import { ParcelPage as Page } from './samples/page'
import { ParcelPage } from './samples/parcel'
import { ParcelPage as Recap } from './samples/recap'
import RouteError from './samples/route-error'
import { reported } from './samples/report'
import { Remember as ClickWrong } from './samples/mistake-click-wrong'
import { Remember as ClickRight } from './samples/mistake-click-right'
import { ParcelPage as ExpectedWrong } from './samples/mistake-expected-wrong'
import { ParcelPage as ExpectedRight } from './samples/mistake-expected-right'
import { ParcelPage as FallbackWrong } from './samples/mistake-fallback-wrong'
import { ParcelPage as FallbackRight } from './samples/mistake-fallback-right'
import { MapBoundary as ReportWrong } from './samples/mistake-report-wrong'
import { MapBoundary as ReportRight } from './samples/mistake-report-right'
import { NewsPage as QuestionPlacement } from './samples/question-placement'
import { ReviewList as QuestionInside } from './samples/question-inside'
import { App as StarterApp } from './samples/challenge/starter/app'

beforeEach(() => {
  vi.spyOn(console, 'error').mockImplementation(() => {})
  vi.spyOn(console, 'info').mockImplementation(() => {})
  reported.length = 0
})
afterEach(() => vi.restoreAllMocks())

const alerts = () => screen.queryAllByRole('alert').map((a) => a.textContent)
const status = () => screen.queryByText('Out for delivery, 14:00–16:00')

describe('the problem', () => {
  test('1: without a boundary, a failing advert removes the whole page', () => {
    expect(() => render(<Parcel1 />)).toThrow("Cannot read properties of undefined (reading 'map')")
    expect(status()).toBeNull()
  })

  test('2: one boundary at the top keeps a message, but the status goes with the advert', () => {
    render(<Parcel2 />)
    expect(alerts()).toEqual(['Something went wrong.Try again'])
    expect(status()).toBeNull()
  })
})

describe('implementations', () => {
  test('basic: the boundary shows its fallback in place of the suggestions, and the status stays', () => {
    render(<Basic />)
    expect(status()).toBeInTheDocument()
    expect(screen.getByText('Suggestions are not available.')).toBeInTheDocument()
  })

  test('improved: each optional part has its own boundary, so the map stays when the suggestions fail', () => {
    render(<Page id="PX-1042" />)
    expect(screen.getByRole('figure', { name: 'Van' })).toHaveTextContent('The van is on Mill Lane, 3 stops away')
    expect(alerts()).toEqual(['Suggestions are not available.Try again'])
  })

  test('recommended: another parcel starts again, and each error is reported once, with where it happened', () => {
    render(<ParcelPage />)
    expect(alerts()).toEqual(['Suggestions are not available.Try again'])
    expect(reported).toHaveLength(1)
    expect(reported[0]!.message).toBe("Cannot read properties of undefined (reading 'map')")
    expect(reported[0]!.where).toContain('Suggestions')

    fireEvent.click(screen.getByRole('button', { name: 'PX-2210' }))
    expect(screen.getByRole('region', { name: 'Suggestions' })).toHaveTextContent('Packing tape')
    expect(alerts()).toEqual(['The map is not available.Try again'])
    expect(reported).toHaveLength(2)
    expect(reported[1]!.where).toContain('VanMap')
  })

  test('recommended: Try again draws the part again, which fails again while its data is wrong', () => {
    render(<ParcelPage />)
    fireEvent.click(screen.getByRole('button', { name: 'Try again' }))
    expect(alerts()).toEqual(['Suggestions are not available.Try again'])
    expect(reported).toHaveLength(2)
  })

  test('real world: the error page of a Next.js route says what happened, and retry asks again', () => {
    const retry = vi.fn()
    render(<RouteError error={new Error('Timed out')} retry={retry} />)
    expect(screen.getByRole('alert')).toHaveTextContent('This parcel could not be loaded.')
    fireEvent.click(screen.getByRole('button', { name: 'Try again' }))
    expect(retry).toHaveBeenCalledOnce()
  })

  test('the recap keeps the status, and replaces the suggestions with a message', () => {
    render(<Recap />)
    expect(status()).toBeInTheDocument()
    expect(alerts()).toEqual(['Suggestions are not available.Try again'])
  })

  test('the starter of the challenge runs in the playground, and fails as a whole page', () => {
    expect(() => render(<StarterApp />)).toThrow('The shop did not answer')
  })
})

describe('mistakes', () => {
  test('a boundary around a click: the error passes it, and nobody is told', () => {
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => { throw new DOMException('The quota has been exceeded.', 'QuotaExceededError') })
    const errors: string[] = []
    const onError = (event: ErrorEvent) => { errors.push(event.message); event.preventDefault() }
    window.addEventListener('error', onError)
    render(<ClickWrong id="PX-1042" />)
    fireEvent.click(screen.getByRole('button', { name: 'Remember this parcel' }))
    window.removeEventListener('error', onError)
    expect(errors).toHaveLength(1)
    expect(alerts()).toEqual([])

    render(<ClickRight id="PX-1042" />)
    fireEvent.click(screen.getAllByRole('button', { name: 'Remember this parcel' })[1]!)
    expect(screen.getByRole('status')).toHaveTextContent('This browser would not keep it.')
  })

  test('a boundary for a case you expect: every delivered parcel is reported as an error', () => {
    render(<ExpectedWrong id="PX-2210" />)
    expect(alerts()).toEqual(['The map is not available.Try again'])
    expect(reported).toHaveLength(1)
    render(<ExpectedRight id="PX-2210" />)
    expect(screen.getByText('Delivered: there is no van to show.')).toBeInTheDocument()
    expect(reported).toHaveLength(1)
  })

  test('a fallback that fails: the error moves up, and the status goes too', () => {
    const delivered = () => screen.queryByText('Delivered, at 09:12')
    render(<FallbackWrong />)
    expect(alerts()).toEqual(['Something went wrong.Try again'])
    expect(delivered()).toBeNull()
    render(<FallbackRight />)
    expect(delivered()).toBeInTheDocument()
    expect(alerts()).toContain('The map is not available.Try again')
  })

  test('reporting while rendering: each render of the fallback reports again', () => {
    function Broken(): never { throw new Error('No van') }
    for (const [Boundary, expected] of [[ReportWrong, 4], [ReportRight, 1]] as const) {
      reported.length = 0
      const ui = (n: number) => <><p>{n}</p><Boundary><Broken /></Boundary></>
      const { rerender, unmount } = render(ui(1))
      rerender(ui(2))
      rerender(ui(3))
      expect(reported).toHaveLength(expected)
      unmount()
    }
  })
})

describe('questions', () => {
  test('placement: the reviews are outside the boundary, so the whole page goes', () => {
    expect(() => render(<QuestionPlacement />)).toThrow('Reviews are down')
  })

  test('inside: the error on line 5 is thrown before the boundary on line 7 exists', () => {
    expect(() => render(<QuestionInside />)).toThrow("Cannot read properties of undefined (reading 'map')")
  })
})
