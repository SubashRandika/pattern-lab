import { render, screen } from '@testing-library/react'
import userEvent, { type UserEvent } from '@testing-library/user-event'
import { Component, createRef, forwardRef, useEffect, useRef, useState, type ComponentProps, type RefCallback } from 'react'
import * as ReactDOM from 'react-dom'
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest'
import { AnswerField } from './samples/answer-field'
import { Dropped, Named, Spread } from './samples/hand-on'
import { mergeRefs } from './samples/merge-refs'
import { Quiz as HalfRight } from './samples/mistake-half-right'
import { Practice as RenderRight } from './samples/mistake-render-right'
import { Practice as RenderWrong } from './samples/mistake-render-wrong'
import { TextField as TellRight } from './samples/mistake-tell-right'
import { TextField as TellWrong } from './samples/mistake-tell-wrong'
import { OldTextField } from './samples/old-text-field'
import { Practice } from './samples/practice'
import { Practice as Practice1 } from './samples/practice-1'
import { Practice as Practice2 } from './samples/practice-2'
import { Lesson as QuestionNull } from './samples/question-null'
import { Search as QuestionSpot } from './samples/question-spot'
import { AnswerField as RecapField } from './samples/recap'
import { TextField } from './samples/text-field'

const answer = () => screen.getByRole('textbox')
const button = (name: string) => screen.getByRole('button', { name })

async function answerWrongly(user: UserEvent) {
  await user.type(answer(), 'perro')
  await user.click(button('Check'))
}

describe('the problem', () => {
  test('1: a component in the middle that takes named props drops the ref, and React says nothing', async () => {
    const error = vi.spyOn(console, 'error')
    const warn = vi.spyOn(console, 'warn')
    const user = userEvent.setup()
    render(<Practice1 />)
    await answerWrongly(user)
    expect(screen.getByRole('status')).toHaveTextContent('Not quite. Try again.')
    expect(button('Check')).toHaveFocus()
    expect(error).not.toHaveBeenCalled()
    expect(warn).not.toHaveBeenCalled()
  })

  test('2: with two refs on one element, the later wins: Clear works, and Check no longer brings the cursor back', async () => {
    const user = userEvent.setup()
    render(<Practice2 />)
    await user.type(answer(), 'perro')
    await user.click(button('Clear'))
    expect(answer()).toHaveValue('')
    expect(answer()).toHaveFocus()
    await answerWrongly(user)
    expect(screen.getByRole('status')).toHaveTextContent('Not quite. Try again.')
    expect(button('Check')).toHaveFocus()
  })
})

describe('implementations', () => {
  test('basic: AnswerField hands the ref on, so Check brings the cursor back', async () => {
    const user = userEvent.setup()
    const field = createRef<HTMLInputElement>()
    render(<AnswerField ref={field} english="cat" value="" onChange={() => {}} />)
    expect(field.current).toBe(answer())
    expect(screen.getByLabelText('“cat” in Spanish')).toBe(answer())
    await user.click(button('Clear'))
    expect(answer()).toHaveFocus()
  })

  test('improved: TextField fills both refs, so Clear and the page both reach the field', async () => {
    const user = userEvent.setup()
    render(<Practice />)
    await user.type(answer(), 'perro')
    await user.click(button('Clear'))
    expect(answer()).toHaveValue('')
    expect(answer()).toHaveFocus()
    await answerWrongly(user)
    expect(screen.getByRole('status')).toHaveTextContent('Not quite. Try again.')
    expect(answer()).toHaveFocus()
  })

  test('the practice page moves to the next word after a right answer, with the cursor in the field', async () => {
    const user = userEvent.setup()
    render(<Practice />)
    expect(screen.getByText('“cat” in Spanish')).toBeInTheDocument()
    await user.type(answer(), ' Gato ')
    await user.click(button('Check'))
    expect(screen.getByText('“house” in Spanish')).toBeInTheDocument()
    expect(answer()).toHaveValue('')
    expect(answer()).toHaveFocus()
    expect(screen.queryByRole('status')).toHaveTextContent('Right!')
  })

  test('TextField makes its merged ref once for each ref: a stable callback runs once while the learner types', async () => {
    const user = userEvent.setup()
    const calls: (HTMLInputElement | null)[] = []
    const report = (node: HTMLInputElement | null) => { calls.push(node) }
    function Page() {
      const [text, setText] = useState('')
      return <TextField label="Answer" ref={report} value={text} onChange={(event) => setText(event.target.value)} onClear={() => setText('')} />
    }
    render(<Page />)
    await user.type(answer(), 'gato')
    expect(calls).toEqual([answer()])
  })

  test('typescript: mergeRefs fills an object ref and empties it when the element leaves', () => {
    const page = createRef<HTMLInputElement>()
    const own = createRef<HTMLInputElement>()
    const { unmount } = render(<input aria-label="a" ref={mergeRefs(own, page)} />)
    expect(page.current).toBe(answer())
    expect(own.current).toBe(answer())
    unmount()
    expect(page.current).toBeNull()
    expect(own.current).toBeNull()
  })

  test('typescript: mergeRefs calls a callback without a cleanup with the element, then with null', () => {
    const calls: string[] = []
    const old = (node: HTMLInputElement | null) => { calls.push(node ? node.tagName : 'null') }
    const { unmount } = render(<input aria-label="a" ref={mergeRefs(old, undefined, null)} />)
    unmount()
    expect(calls).toEqual(['INPUT', 'null'])
  })

  test('typescript: mergeRefs calls the cleanup of a callback that has one, and never calls it with null', () => {
    const calls: string[] = []
    const modern = (node: HTMLInputElement | null) => {
      calls.push(node ? node.tagName : 'null')
      return () => { calls.push('cleanup') }
    }
    const { unmount } = render(<input aria-label="a" ref={mergeRefs(modern)} />)
    unmount()
    expect(calls).toEqual(['INPUT', 'cleanup'])
  })

  test('real world: forwardRef still works in React 19.3.1, without a warning, and its props hold no ref', () => {
    const error = vi.spyOn(console, 'error')
    const warn = vi.spyOn(console, 'warn')
    const field = createRef<HTMLInputElement>()
    render(<OldTextField ref={field} label="Answer" />)
    expect(field.current).toBe(answer())
    expect(error).not.toHaveBeenCalled()
    expect(warn).not.toHaveBeenCalled()
  })
})

describe('what React does with a ref', () => {
  test('a component that names the ref or spreads it hands it on; one that takes only what it uses drops it', () => {
    const named = createRef<HTMLInputElement>()
    const spread = createRef<HTMLInputElement>()
    const dropped = createRef<HTMLInputElement>()
    render(<><Named ref={named} aria-label="named" /><Spread ref={spread} aria-label="spread" /><Dropped ref={dropped} /></>)
    expect(named.current).toBe(screen.getByLabelText('named'))
    expect(spread.current).toBe(screen.getByLabelText('spread'))
    expect(dropped.current).toBeNull()
  })

  test('React never calls a callback that returns a cleanup with null, and calls one without a cleanup with null', () => {
    const calls: string[] = []
    const modern: RefCallback<HTMLInputElement> = (node) => { calls.push(`modern ${node?.tagName}`); return () => { calls.push('modern cleanup') } }
    const old: RefCallback<HTMLInputElement> = (node) => { calls.push(`old ${node ? node.tagName : 'null'}`) }
    const { unmount } = render(<><input aria-label="a" ref={modern} /><input aria-label="b" ref={old} /></>)
    unmount()
    expect(calls).toEqual(['modern INPUT', 'old INPUT', 'modern cleanup', 'old null'])
  })

  test('a callback written in the JSX runs again after every render, after the old cleanup', () => {
    const calls: string[] = []
    function Field({ round }: { round: number }) {
      return <input aria-label="a" ref={(node) => { calls.push(`${round} ${node?.tagName}`); return () => { calls.push(`${round} cleanup`) } }} />
    }
    const { rerender } = render(<Field round={1} />)
    rerender(<Field round={2} />)
    expect(calls).toEqual(['1 INPUT', '1 cleanup', '2 INPUT'])
  })

  test('TypeScript refuses a ref cleanup that returns a value, and takes one in braces', () => {
    const list = new Set<HTMLInputElement>()
    // @ts-expect-error The cleanup returns the boolean of delete.
    const returns: RefCallback<HTMLInputElement> = (node) => { if (node) list.add(node); return () => list.delete(node!) }
    const braces: RefCallback<HTMLInputElement> = (node) => { if (node) list.add(node); return () => { list.delete(node!) } }
    const { unmount } = render(<><input aria-label="a" ref={braces} /><input aria-label="b" ref={returns} /></>)
    expect(list.size).toBe(2)
    unmount()
    expect(list.size).toBe(0)
  })

  test('a component that spreads its props onto the input hands the ref on, and so does memo around it', async () => {
    const { memo } = await import('react')
    const Field = memo(function Field(props: ComponentProps<'input'>) { return <input {...props} /> })
    const field = createRef<HTMLInputElement>()
    render(<Field ref={field} aria-label="a" />)
    expect(field.current).toBe(answer())
  })

  test('without ref in its props type, TypeScript refuses a ref for a component', () => {
    function Hint({ text }: { text: string }) { return <p>{text}</p> }
    const field = createRef<HTMLParagraphElement>()
    // @ts-expect-error Hint does not take a ref.
    render(<Hint ref={field} text="Say it out loud" />)
    expect(field.current).toBeNull()
  })

  test('the ref of a class component is the instance', () => {
    class Timer extends Component { render() { return <p>Timer</p> } }
    const timer = createRef<Timer>()
    render(<Timer ref={timer} />)
    expect(timer.current).toBeInstanceOf(Timer)
  })

  test('a string ref throws in React 19', () => {
    vi.spyOn(console, 'error').mockImplementation(() => {})
    class Old extends Component { render() { return <input ref={'answer' as never} /> } }
    expect(() => render(<Old />)).toThrow('Expected ref to be a function, an object returned by React.createRef(), or undefined/null.')
  })

  test('React DOM 19 no longer has findDOMNode or render', () => {
    expect((ReactDOM as Record<string, unknown>).findDOMNode).toBeUndefined()
    expect((ReactDOM as Record<string, unknown>).render).toBeUndefined()
  })

  test('reading element.ref warns, and the ref is in element.props.ref', () => {
    const error = vi.spyOn(console, 'error').mockImplementation(() => {})
    const ref = createRef<HTMLInputElement>()
    const element = <input ref={ref} />
    expect(element.props.ref).toBe(ref)
    expect((element as unknown as { ref: unknown }).ref).toBe(ref)
    expect(String(error.mock.calls[0]?.[0])).toContain('Accessing element.ref was removed in React 19. ref is now a regular prop.')
  })
})

describe('mistakes', () => {
  beforeEach(() => { Element.prototype.scrollIntoView = vi.fn() })
  afterEach(() => { delete (Element.prototype as Partial<Element>).scrollIntoView })

  test('a merged ref made at every render scrolls the page back to the field at every letter', async () => {
    const user = userEvent.setup()
    render(<RenderWrong />)
    await user.type(answer(), 'gato')
    expect(Element.prototype.scrollIntoView).toHaveBeenCalledTimes(5)
  })

  test('made once, it scrolls once', async () => {
    const user = userEvent.setup()
    render(<RenderRight />)
    await user.type(answer(), 'gato')
    expect(Element.prototype.scrollIntoView).toHaveBeenCalledTimes(1)
  })

  /** The page puts the cursor in the answer when the learner presses /, while there is an answer to type. */
  function ShortcutPage({ Field }: { Field: typeof TellWrong }) {
    const field = useRef<HTMLInputElement>(null)
    const [answer, setAnswer] = useState('')
    const [shown, setShown] = useState(false)
    useEffect(() => {
      function jump(event: KeyboardEvent) {
        if (event.key !== '/' || !field.current) return
        event.preventDefault()
        field.current.focus()
      }
      document.addEventListener('keydown', jump)
      return () => document.removeEventListener('keydown', jump)
    }, [])
    return (
      <>
        {shown ? <p>“cat” is “gato”.</p> : <Field label="“cat” in Spanish" ref={field} value={answer} onChange={(event) => setAnswer(event.target.value)} onClear={() => setAnswer('')} />}
        <button onClick={() => setShown(true)}>Show the answer</button>
        <label>Notes <textarea /></label>
      </>
    )
  }

  test('a merge whose cleanup forgets the page leaves the page holding a field that is gone, so / no longer types', async () => {
    const user = userEvent.setup()
    render(<ShortcutPage Field={TellWrong} />)
    await user.click(button('Show the answer'))
    expect(screen.queryByRole('textbox', { name: /in Spanish/ })).toBeNull()
    await user.type(screen.getByRole('textbox', { name: 'Notes' }), 'r/rr')
    expect(screen.getByRole('textbox', { name: 'Notes' })).toHaveValue('rrr')
  })

  test('a merge that empties every ref leaves the page knowing that the field is gone, so / types', async () => {
    const user = userEvent.setup()
    render(<ShortcutPage Field={TellRight} />)
    await user.click(button('Show the answer'))
    await user.type(screen.getByRole('textbox', { name: 'Notes' }), 'r/rr')
    expect(screen.getByRole('textbox', { name: 'Notes' })).toHaveValue('r/rr')
  })

  test('both versions put the cursor in the field on /, while it is there', async () => {
    for (const Field of [TellWrong, TellRight]) {
      const user = userEvent.setup()
      const { unmount } = render(<ShortcutPage Field={Field} />)
      await user.keyboard('/')
      expect(screen.getByRole('textbox', { name: /in Spanish/ })).toHaveFocus()
      unmount()
    }
  })

  test('half out of forwardRef: the props that forwardRef hands over have no ref, so the spread drops it, and React warns', async () => {
    const error = vi.spyOn(console, 'error').mockImplementation(() => {})
    // React warns when forwardRef is called, so the sample is loaded only now, and only here.
    const { Quiz: HalfWrong } = await import('./samples/mistake-half-wrong')
    const user = userEvent.setup()
    render(<HalfWrong />)
    expect(String(error.mock.calls[0]?.[0])).toContain('forwardRef render functions accept exactly two parameters: props and ref.')
    expect(String(error.mock.calls[0]?.[1])).toContain('Did you forget to use the ref parameter?')
    await user.click(button('Start'))
    expect(button('Start')).toHaveFocus()
  })

  test('without forwardRef, the spread hands the ref on', async () => {
    const user = userEvent.setup()
    render(<HalfRight />)
    await user.click(button('Start'))
    expect(answer()).toHaveFocus()
  })
})

describe('questions', () => {
  test('hands: of the four fields, only the one that spreads its props hands the ref on', () => {
    vi.spyOn(console, 'error').mockImplementation(() => {})
    function Spreads(props: ComponentProps<'input'>) { return <input aria-label="spreads" {...props} /> }
    function TakesValue({ value }: ComponentProps<'input'>) { return <input aria-label="takes value" value={value} readOnly /> }
    const HalfWay = forwardRef<HTMLInputElement, ComponentProps<'input'>>(function HalfWay(props) { return <input aria-label="half way" {...props} /> })
    function NamesIt({ ref, ...rest }: ComponentProps<'input'>) { void ref; return <input aria-label="names it" {...rest} /> }
    const refs = [createRef<HTMLInputElement>(), createRef<HTMLInputElement>(), createRef<HTMLInputElement>(), createRef<HTMLInputElement>()] as const
    render(<><Spreads ref={refs[0]} /><TakesValue ref={refs[1]} /><HalfWay ref={refs[2]} /><NamesIt ref={refs[3]} /></>)
    expect(refs.map((ref) => ref.current?.getAttribute('aria-label') ?? null)).toEqual(['spreads', null, null, null])
  })

  test('null: a component that never names ref leaves the page with null', async () => {
    const log = vi.spyOn(console, 'log').mockImplementation(() => {})
    const user = userEvent.setup()
    render(<QuestionNull />)
    await user.click(button('Say it'))
    expect(log).toHaveBeenCalledWith(null)
  })

  test('spot: the spread after ref={own} gives the element to the page, and Clear loses it', async () => {
    const user = userEvent.setup()
    function Page() {
      const field = useRef<HTMLInputElement>(null)
      return <><QuestionSpot ref={field} /><button onClick={() => field.current?.focus()}>To the search</button></>
    }
    render(<Page />)
    await user.click(button('To the search'))
    expect(answer()).toHaveFocus()
    await user.click(button('Clear'))
    expect(button('Clear')).toHaveFocus()
  })
})

describe('recap', () => {
  test('the recap brings the cursor back after Check and after Clear', async () => {
    const user = userEvent.setup()
    function Page() {
      const field = useRef<HTMLInputElement>(null)
      const [text, setText] = useState('')
      return (
        <>
          <RecapField ref={field} english="cat" value={text} onChange={(event) => setText(event.target.value)} onClear={() => setText('')} />
          <button onClick={() => field.current?.focus()}>Check</button>
        </>
      )
    }
    render(<Page />)
    await user.type(answer(), 'perro')
    await user.click(button('Clear'))
    expect(answer()).toHaveValue('')
    expect(answer()).toHaveFocus()
    await user.click(button('Check'))
    expect(answer()).toHaveFocus()
  })
})
