import { fireEvent, render, screen } from '@testing-library/react'
import type { ReactNode } from 'react'
import { renderToString } from 'react-dom/server'
import { beforeEach, describe, expect, test, vi } from 'vitest'
import { renderServer } from '@/test/render-server'
import RootLayout from './samples/app/layout'
import OldClasses from './samples/app/classes/page-1'
import OldMembers from './samples/app/members/page-1'
import ClassesPage from './samples/app/desk/classes/page'
import * as mistakePage from './samples/app/desk/classes/mistake-page-wrong'
import DeskError from './samples/app/desk/error'
import DeskLayout from './samples/app/desk/layout'
import MembersPage from './samples/app/desk/members/page'
import CheckLayout from './samples/app/desk/mistake-check-wrong'
import * as recap from './samples/app/desk/recap'
import VisitorsLayout from './samples/app/visitors/layout'
import RootWrong from './samples/app/visitors/mistake-root-wrong'
import PricesPage from './samples/app/visitors/prices/page'
import { getMembers } from './samples/data/mistake-check-right'
import { MemberSearch } from './samples/components/member-search'
import { MenuLink } from './samples/components/menu-link'
import { MenuLink as QuestionLink } from './samples/components/question-link'

// What the router keeps, and what an answer holds, was checked in a real build with these files: see D-113.
const visit = vi.hoisted(() => ({ path: '/members', session: 'k7-3f' as string | undefined }))
vi.mock('next/navigation', () => ({
  usePathname: () => visit.path,
  redirect: (to: string) => { throw new Error(`to ${to}`) },
}))
vi.mock('next/headers', () => ({ cookies: async () => ({ get: () => visit.session && { value: visit.session } }) }))
vi.mock('next/link', () => ({ default: (props: React.ComponentProps<'a'>) => <a {...props} /> }))
beforeEach(() => Object.assign(visit, { path: '/members', session: 'k7-3f' }))

const show = async (tree: ReactNode) => {
  const { errors, payload, page } = await renderServer(tree, { MemberSearch, MenuLink })
  if (!errors.length) render(<>{await page()}</>)
  return { errors, payload }
}
const marked = () => screen.getAllByRole('link').filter((a) => a.getAttribute('aria-current') === 'page').map((a) => a.textContent)

describe('the problem', () => {
  test('1: the members page draws the whole frame', async () => {
    await show(<OldMembers />)
    expect(screen.getByLabelText('Find a member')).toBeInTheDocument()
    expect(marked()).toEqual(['Members'])
  })
  test('2: the copied line marks the wrong link', async () => {
    await show(<OldClasses />)
    expect(screen.getByRole('heading', { name: 'Classes' })).toBeInTheDocument()
    expect(marked()).toEqual(['Members'])
  })
})

describe('the shell', () => {
  test('the desk layout holds the menu and the search, and the page is only its own content', async () => {
    await show(<DeskLayout><MembersPage /></DeskLayout>)
    fireEvent.change(screen.getByLabelText('Find a member'), { target: { value: 'ines' } })
    expect(screen.getByLabelText('Find a member')).toHaveValue('ines')
    expect(screen.getByRole('main')).toHaveTextContent('MembersInesTomas')
  })
  test.each([['/members', ['Members']], ['/members/7', ['Members']], ['/classes', ['Classes']], ['/memberships', []]])('at %s, %j is marked', async (path, names) => {
    visit.path = path
    await show(<DeskLayout>{null}</DeskLayout>)
    expect(marked()).toEqual(names)
  })
  test('the error page offers another try', () => {
    const retry = vi.fn()
    render(<DeskError retry={retry} />)
    fireEvent.click(screen.getByRole('button', { name: 'Try again' }))
    expect(retry).toHaveBeenCalledOnce()
  })
  test('visitors get another header, in the same document', () => {
    const html = renderToString(<RootLayout><VisitorsLayout><PricesPage /></VisitorsLayout></RootLayout>)
    expect(html).toBe('<html lang="en"><head></head><body><header>The Overhang, climbing for everyone</header><main><h1>Prices</h1><p>A day in the hall costs €14.</p></main></body></html>')
    expect(renderToString(<RootWrong><PricesPage /></RootWrong>)).toBe(html)
  })
  test('the recap', async () => {
    await show(<recap.DeskLayout><recap.MembersPage /></recap.DeskLayout>)
    expect(marked()).toEqual(['Members'])
    expect(screen.getAllByRole('listitem')).toHaveLength(2)
  })
})

describe('who is signed in', () => {
  test.each([undefined, 'made-up'])('with the session %s, a page sends no names', async (session) => {
    visit.session = session
    const { errors, payload } = await show(<DeskLayout><MembersPage /></DeskLayout>)
    expect(errors).toEqual(['to /prices'])
    expect(payload).not.toContain('Ines')
    expect((await show(<ClassesPage />)).errors).toEqual(['to /prices'])
  })
  test('a check in the function that gets the data', async () => {
    expect(await getMembers()).toHaveLength(2)
    visit.session = undefined
    await expect(getMembers()).rejects.toThrow('to /prices')
  })
  test('the check in the layout works when the layout runs', async () => {
    visit.session = undefined
    expect((await show(<CheckLayout>{null}</CheckLayout>)).errors).toEqual(['to /prices'])
  })
})

test('the page with everything in it shows the same as the thin one', async () => {
  const thick = await renderServer(<mistakePage.default />), thin = await renderServer(<ClassesPage />)
  expect(renderToString(await thick.page())).toBe(renderToString(await thin.page()))
  expect(Object.keys(mistakePage).sort()).toEqual(['ClassList', 'default'])
})

test('the question: a link that is marked too often', () => {
  visit.path = '/memberships'
  render(<QuestionLink href="/members" name="Members" />)
  expect(marked()).toEqual(['Members'])
})
