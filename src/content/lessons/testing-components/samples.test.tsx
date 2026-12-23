import { act, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { useEffect, useState } from 'react'
import { afterEach, describe, expect, test, vi } from 'vitest'
import { describeSample } from '@/test/describe-sample'
import { broken } from './broken-sign-up'
import { SignUp as SignUp1 } from './samples/sign-up-1'

type Bug = Parameters<typeof broken>[0]
/** Loads a sample whose sign-up has a bug. */
const withBug = (bug: Bug, load: () => Promise<unknown>) => () => {
  vi.doMock('./samples/sign-up', () => ({ SignUp: broken(bug) }))
  return load()
}
const withoutBug = (load: () => Promise<unknown>) => () => {
  vi.doUnmock('./samples/sign-up')
  return load()
}

describe('the problem', () => {
  // sign-up-1.test.tsx itself runs with our tests, and passes.
  test('1: the keyboard cannot reach Sign up, and it has no role', async () => {
    const user = userEvent.setup()
    render(<SignUp1 />)
    await user.tab()
    expect(screen.getByRole('textbox')).toHaveFocus()
    await user.tab()
    expect(document.body).toHaveFocus()
    expect(() => screen.getByRole('button', { name: 'Sign up' })).toThrow('Unable to find an accessible element with the role "button" and name "Sign up"')
    expect(() => screen.getByLabelText('Name')).toThrow('Unable to find a label with the text of: Name')
  })

  describeSample('2: a new class name breaks the test, though the page still works', () => {
    vi.doMock('./samples/sign-up-1', () => ({
      SignUp: () => <div ref={(node) => { node?.querySelector('.btn-blue')?.setAttribute('class', 'btn-primary') }}><SignUp1 /></div>,
    }))
    return import('./samples/sign-up-1.test')
  }, ['fails'])
})

describe('the tests notice what is broken', () => {
  const signUp = () => import('./samples/sign-up.test')
  const rules = () => import('./samples/rules.test')
  describeSample('a <div> for a button', withBug('div for a button', signUp), ['fails'])
  describeSample('nothing is saved', withBug('saves nothing', signUp), ['fails'])
  describeSample('no check of the age', withBug('no age check', rules), ['fails', 'passes'])
  describeSample('a full course still takes swimmers', withBug('ignores a full course', rules), ['passes', 'fails'])
  describeSample('the recap passes', withoutBug(() => import('./samples/recap')), ['passes'])
  describeSample('the recap notices too', withBug('saves nothing', () => import('./samples/recap')), ['fails'])
})

describe('mistakes', () => {
  const awaitWrong = () => import('./samples/mistake-await-wrong')
  const awaitRight = () => import('./samples/mistake-await-right')
  describeSample('await, wrong: passes, also for a page that saves without an age', withBug('no age check', awaitWrong), ['passes'])
  describeSample('await, right: notices it', withBug('no age check', awaitRight), ['fails'])
  describeSample('await, right: passes for the real page', withoutBug(awaitRight), ['passes'])

  const fireWrong = () => import('./samples/mistake-fire-wrong')
  const fireRight = () => import('./samples/mistake-fire-right')
  describeSample('fireEvent, wrong: passes, though nobody can type the name', withBug('short names only', fireWrong), ['passes'])
  describeSample('fireEvent, right: notices it', withBug('short names only', fireRight), ['fails'])
  describeSample('fireEvent, right: passes for the real page', withoutBug(fireRight), ['passes'])

  describeSample('shared, wrong: the second test fails after the first, for a page that works', withoutBug(() => import('./samples/mistake-shared-wrong')), ['passes', 'fails'])
  describeSample('shared, right', withoutBug(() => import('./samples/mistake-shared-right')), ['passes', 'passes'])
})

describe('questions', () => {
  describeSample('a <div> is not a button', () => import('./samples/question-div'), ['fails'])
  describeSample('an expect without a matcher checks nothing', withBug('no age check', () => import('./samples/question-spot')), ['passes'])
})

describe('what the concept says', () => {
  test('getBy throws for none and for several, queryBy gives null, findBy waits', async () => {
    function Late() {
      const [shown, setShown] = useState(false)
      useEffect(() => { const timer = setTimeout(() => setShown(true), 50); return () => clearTimeout(timer) }, [])
      return <><button>Add</button><button>Add</button>{shown && <p>Here now</p>}</>
    }
    render(<Late />)
    expect(() => screen.getByRole('button', { name: 'Add' })).toThrow('Found multiple elements with the role "button" and name "Add"')
    expect(() => screen.getByText('Here now')).toThrow('Unable to find an element with the text: Here now')
    expect(screen.queryByText('Here now')).toBeNull()
    expect(await screen.findByText('Here now')).toBeVisible()
  })

  test('user-event does what a person can: a disabled button and one that takes no clicks do nothing', async () => {
    const user = userEvent.setup()
    const clicked = vi.fn()
    render(<><button disabled onClick={clicked}>Off</button><button style={{ pointerEvents: 'none' }} onClick={clicked}>Ghost</button></>)
    await user.click(screen.getByRole('button', { name: 'Off' }))
    await expect(user.click(screen.getByRole('button', { name: 'Ghost' }))).rejects.toThrow('Unable to perform pointer interaction as the element has `pointer-events: none`')
    expect(clicked).not.toHaveBeenCalled()
  })

  describe('act', () => {
    let change: (n: number) => void
    function Places() {
      const [places, setPlaces] = useState(3)
      useEffect(() => { change = setPlaces }, [])
      return <p>{places} places</p>
    }
    const env = globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }
    afterEach(() => { delete env.IS_REACT_ACT_ENVIRONMENT })

    test('a change that a test makes by itself shows after act, and not before', async () => {
      render(<Places />)
      change(2)
      expect(screen.getByText('3 places')).toBeVisible()
      await act(async () => {})
      act(() => change(1))
      expect(screen.getByText('1 places')).toBeVisible()
    })

    test('React warns about it only when the environment says that it is a test', async () => {
      const error = vi.spyOn(console, 'error').mockImplementation(() => {})
      render(<Places />)
      change(2)
      await act(async () => {})
      expect(error).not.toHaveBeenCalled()
      env.IS_REACT_ACT_ENVIRONMENT = true
      change(1)
      expect(String(error.mock.calls[0]?.[0])).toContain('not wrapped in act(...)')
    })
  })

  test('jsdom lays nothing out, so a hidden part still counts as visible', () => {
    render(<div style={{ position: 'relative' }}><p>Mia is signed up</p><div style={{ position: 'absolute', inset: 0, background: 'white' }} /></div>)
    expect(screen.getByText('Mia is signed up')).toBeVisible()
    expect(screen.getByText('Mia is signed up').getBoundingClientRect().width).toBe(0)
  })
})
