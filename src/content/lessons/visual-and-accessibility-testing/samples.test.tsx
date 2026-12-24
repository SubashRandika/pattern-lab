import { render } from '@testing-library/react'
import axe from 'axe-core'
import { describe, expect, test, vi } from 'vitest'
import { describeSample } from '@/test/describe-sample'
import { Notice as Covering } from './samples/notice-1'

// The browser samples (.spec.ts) run in e2e/visual-and-accessibility-testing.spec.ts. Those named .test run here too, and pass.

describe('a notice covers the page', () => {
  describeSample('the test in jsdom does not notice', () => {
    vi.doMock('./samples/notice', () => ({ Notice: Covering }))
    return import('./samples/box-office-1.test')
  }, ['passes'])
})

describe('stories are tests', () => {
  describeSample('a button that does nothing fails both', () => {
    vi.doUnmock('./samples/notice')
    vi.doMock('./samples/box-office', () => ({ BoxOffice: () => <><button>Pay €24</button><p role="status" /></> }))
    return import('./samples/stories.test')
  }, ['fails', 'fails'])
})

describe('axe in jsdom', () => {
  const look = async (part: React.ReactElement) => {
    const { violations, incomplete } = await axe.run(render(part).container)
    return { found: violations.map(({ id }) => id), unsure: incomplete.map(({ id }) => id) }
  }
  test('cannot tell whether a text is too pale', async () =>
    expect(await look(<p style={{ color: '#ccc', background: '#fff' }}>Sold out</p>)).toEqual({ found: [], unsure: ['color-contrast'] }))
  test('finds a field without a name and a picture without a text', async () => {
    expect((await look(<input />)).found).toEqual(['label'])
    // eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text
    expect((await look(<img src="a.png" />)).found).toEqual(['image-alt'])
  })
  test('misses a div used as a button, and a text that says nothing', async () => {
    expect((await look(<div onClick={() => {}}>Pay €24</div>)).found).toEqual([])
    // eslint-disable-next-line @next/next/no-img-element
    expect((await look(<img src="a.png" alt="IMG_0042.png" />)).found).toEqual([])
  })
})
