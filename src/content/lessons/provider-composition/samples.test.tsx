import { act, fireEvent, render, screen } from '@testing-library/react'
import { ESLint } from 'eslint'
import { createContext, use, useState, type ReactNode } from 'react'
import { renderToString } from 'react-dom/server'
import { describe, expect, test } from 'vitest'
import { BookingProvider, PlaceStep, useBooking } from './samples/booking'
import { Greeting } from './samples/greeting'
import RootLayout from './samples/layout'
import { LearnerProvider } from './samples/learner'
import { LearnerProvider as LearnerProvider1 } from './samples/learner-1'
import * as defaultRight from './samples/mistake-default-right'
import * as defaultWrong from './samples/mistake-default-wrong'
import { Shell as JoinRight } from './samples/mistake-join-right'
import { Shell as JoinWrong } from './samples/mistake-join-wrong'
import TwiceRight from './samples/mistake-twice-right'
import TwiceWrong from './samples/mistake-twice-wrong'
import { PracticeLog, useLog } from './samples/practice-log'
import { AppProviders } from './samples/providers'
import { AppProviders as AppProviders1 } from './samples/providers-1'
import { Page as OrderQuestion } from './samples/question-order'
import { TeacherProvider } from './samples/question-spot'
import * as recap from './samples/recap'
import { LearnerContext } from './samples/learner'
import { LanguageProvider } from './samples/language'
import { join } from './samples/join'

// Providers in the layouts of a real Next.js build: see D-115.
const type = (text: string) => fireEvent.change(screen.getByRole('textbox'), { target: { value: text } })
const click = (name: string) => act(async () => fireEvent.click(screen.getByRole('button', { name })))
const Note = () => <input aria-label="Note" defaultValue="" />

describe('the problem', () => {
  test.each([['1: a provider that comes and goes empties the page', LearnerProvider1, ''], ['a provider that is always there does not', LearnerProvider, 'Station']])('%s', async (_, Provider, kept) => {
    render(<Provider><BookingProvider><PlaceStep /></BookingProvider></Provider>)
    type('Station')
    await click('Sign in')
    expect(screen.getByRole('textbox')).toHaveValue(kept)
  })
  test.each([['2: the wrong order gives English, and no error', AppProviders1, 'Your lesson is booked.'], ['the right order gives German', AppProviders, 'Deine Fahrstunde ist gebucht.']])('%s', async (_, Providers, text) => {
    render(<Providers><BookingProvider><PlaceStep /></BookingProvider></Providers>)
    await click('Sign in')
    await click('Book')
    expect(screen.getByRole('status')).toHaveTextContent(text)
  })
})

describe('the parts', () => {
  test('the root layout puts the providers around the page', () => {
    expect(renderToString(<RootLayout><h1>Hi</h1></RootLayout>)).toContain('<button>Sign in</button><h1>Hi</h1><p role="status"></p>')
  })
  test('the booking hook complains without its provider', () => {
    const Outside = () => <>{useBooking().place}</>
    expect(() => renderToString(<Outside />)).toThrow('useBooking needs a BookingProvider')
  })
  test('the log starts again for another learner', () => {
    const Hours = () => { const log = useLog(); return <button onClick={log.add}>{log.hours} h</button> }
    const page = (name: string) => <LearnerContext value={{ name, language: 'en' }}><PracticeLog><Hours /></PracticeLog></LearnerContext>
    const { rerender } = render(page('Mila'))
    fireEvent.click(screen.getByText('0 h'))
    rerender(page('Mila'))
    expect(screen.getByText('1 h')).toBeInTheDocument()
    rerender(page('Jon'))
    expect(screen.getByText('0 h')).toBeInTheDocument()
  })
  test('a key around the booking would empty it at the sign-in', () => {
    const page = (name?: string) => <BookingProvider key={name}><PlaceStep /></BookingProvider>
    const { rerender } = render(page())
    type('Station')
    rerender(page('Mila'))
    expect(screen.getByRole('textbox')).toHaveValue('')
  })
  test('a change runs the providers and the readers, and nothing else', async () => {
    const runs: string[] = []
    const Plain = () => { runs.push('Plain'); return null }
    render(<AppProviders><Plain /><Greeting /></AppProviders>)
    await click('Sign in')
    expect(runs).toEqual(['Plain'])
    expect(screen.getByText('Hello, Mila')).toBeInTheDocument()
  })
  test('thirty providers around a part do not run at its changes', () => {
    let runs = 0
    const Context = createContext(0)
    const P = ({ children }: { children: ReactNode }) => { runs++; return <Context value={1}>{children}</Context> }
    const Leaf = () => { const [n, set] = useState(0); return <button onClick={() => set(n + 1)}>{n}</button> }
    const All = join(...Array.from({ length: 30 }, () => P))
    render(<All><Leaf /></All>)
    for (let i = 0; i < 5; i++) fireEvent.click(screen.getByRole('button'))
    expect(screen.getByText('5')).toBeInTheDocument()
    expect(runs).toBe(30)
  })
  test('the recap', () => {
    const Reads = () => <p>{use(recap.Language)}</p>
    render(<recap.AppProviders><Reads /></recap.AppProviders>)
    expect(screen.getByText('de')).toBeInTheDocument()
  })
})

describe('mistakes', () => {
  test('a default hides that the provider is missing', () => {
    const Wrong = () => <>{defaultWrong.useLanguage()}</>, Right = () => <>{defaultRight.useLanguage()}</>
    expect(renderToString(<Wrong />)).toBe('en')
    expect(() => renderToString(<Right />)).toThrow('useLanguage needs a LanguageProvider')
  })
  test.each([['joined while rendering', JoinWrong, ''], ['written out', JoinRight, 'Station']])('%s: what is left after opening the menu', async (_, Shell, kept) => {
    render(<Shell><Note /></Shell>)
    type('Station')
    await click('Menu')
    expect(screen.getByRole('textbox')).toHaveValue(kept)
  })
  test('joined once, outside, it works', () => {
    const All = join(LearnerProvider, LanguageProvider)
    const { rerender } = render(<All><Note /></All>)
    type('Station')
    rerender(<All><Note /></All>)
    expect(screen.getByRole('textbox')).toHaveValue('Station')
  })
  test('the same provider twice: two learners', async () => {
    const { unmount } = render(<AppProviders><TwiceWrong /></AppProviders>)
    await act(async () => fireEvent.click(screen.getAllByRole('button', { name: 'Sign in' })[0]!))
    expect(screen.getByText('Hello')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Sign in' })).toBeInTheDocument()
    unmount()
    render(<AppProviders><TwiceRight /></AppProviders>)
    await click('Sign in')
    expect(screen.getByText('Hello, Mila')).toBeInTheDocument()
  })
  test('the lint rule sees the joined providers', { timeout: 60_000 }, async () => {
    const [result] = await new ESLint({ overrideConfig: { rules: { 'react-hooks/static-components': 'error' } } }).lintFiles(['src/content/lessons/provider-composition/samples/mistake-join-wrong.tsx'])
    expect(result!.messages.map((m) => m.ruleId)).toEqual(['react-hooks/static-components'])
  })
})

test('questions', () => {
  const { container, unmount } = render(<OrderQuestion />)
  expect(container).toHaveTextContent('manual: €55')
  unmount()
  const page = (teacher: string | null) => <TeacherProvider teacher={teacher}><Note /></TeacherProvider>
  const { rerender } = render(page(null))
  type('x')
  rerender(page('Ute'))
  expect(screen.getByRole('textbox')).toHaveValue('')
})
