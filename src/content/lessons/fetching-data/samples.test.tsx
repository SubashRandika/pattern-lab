import { render, screen } from '@testing-library/react'
import type { ReactNode } from 'react'
import { beforeEach, describe, expect, test, vi } from 'vitest'
import { renderServer } from '@/test/render-server'
import * as downRight from './samples/mistake-down-right'
import * as downWrong from './samples/mistake-down-wrong'
import { CourseNames as OwnRight } from './samples/mistake-own-right'
import { CourseNames as OwnWrong } from './samples/mistake-own-wrong'
import * as sharedRight from './samples/mistake-shared-right'
import * as sharedWrong from './samples/mistake-shared-wrong'
import * as storeRight from './samples/mistake-store-right'
import * as storeWrong from './samples/mistake-store-wrong'
import MemberPage from './samples/member-page'
import MemberPage1 from './samples/member-page-1'
import MemberPage2 from './samples/member-page-2'
import ShelfPage from './samples/question-args'
import ShelvesPage from './samples/question-inside'
import * as recap from './samples/recap'
import { db } from './samples/studio'

// What `'use cache'` does, and the times, were checked in real builds: see D-104. Here Next.js only lends its names.
const visitor = vi.hoisted(() => ({ id: 'm1' }))
vi.mock('next/headers', () => ({ cookies: async () => ({ get: () => ({ value: visitor.id }) }) }))
const kept = vi.hoisted(() => ({ cacheLife: vi.fn(), cacheTag: vi.fn() }))
vi.mock('next/cache', () => kept)
vi.mock('react', async (original) => {
  const { serverCache } = await import('@/test/render-server')
  return { ...(await original<typeof import('react')>()), cache: serverCache }
})

let events: string[]
beforeEach(() => {
  visitor.id = 'm1'
  events = []
  for (const name of ['member', 'courses', 'firings'] as const) {
    const ask = db[name] as (id?: string) => Promise<unknown>
    vi.spyOn(db, name).mockImplementation((async (id?: string) => {
      events.push(`ask ${name}`)
      const answer = await ask(id)
      events.push(`got ${name}`)
      return answer
    }) as never)
  }
})

const asked = (name: string) => events.filter((event) => event === `ask ${name}`).length
async function visit(page: ReactNode) {
  const { errors, page: read } = await renderServer(page)
  expect(errors).toEqual([])
  return render(<>{await read()}</>).container
}
const member = 'Throwing bowls, €80'

describe('the problem', () => {
  test('1: every question waits for the one before it', async () => {
    expect(await visit(<MemberPage1 />)).toHaveTextContent(member)
    expect(events).toEqual(['ask member', 'got member', 'ask courses', 'got courses', 'ask firings', 'got firings'])
  })
  test('2: courses and kiln load side by side, but the member is asked three times', async () => {
    expect(await visit(<MemberPage2 />)).toHaveTextContent(member)
    expect(asked('member')).toBe(3)
    expect(Math.max(events.indexOf('ask courses'), events.indexOf('ask firings'))).toBeLessThan(events.indexOf('got courses'))
    expect(events.indexOf('ask courses')).toBeGreaterThan(events.indexOf('got member'))
  })
})

describe('implementations', () => {
  test('the page: everything starts at once, and nothing is asked twice', async () => {
    const page = await visit(<MemberPage />)
    expect(screen.getByRole('heading', { name: 'Your studio' })).toBeInTheDocument()
    for (const text of ['Hello, Ines', member, 'Kiln: Tuesday, Friday. Your shelf: 14']) expect(page).toHaveTextContent(text)
    expect(events.slice(0, 3).sort()).toEqual(['ask courses', 'ask firings', 'ask member'])
    expect(events).toHaveLength(6)
  })
  test('each visit asks again, and gets its own member', async () => {
    await visit(<MemberPage />)
    visitor.id = 'm2'
    expect(await visit(<MemberPage />)).toHaveTextContent('Hello, Kofi')
    expect(asked('member')).toBe(2)
  })
  test('the courses are kept for days, with a tag', async () => {
    await visit(<MemberPage />)
    expect(kept.cacheLife).toHaveBeenCalledWith('days')
    expect(kept.cacheTag).toHaveBeenCalledWith('courses')
  })
  test('recap: two lists ask for the member once', async () => {
    expect(await visit(<><recap.CourseList /><recap.CourseList /></>)).toHaveTextContent(member)
    expect(asked('member')).toBe(1)
  })
})

describe('mistakes', () => {
  const name = async (get: () => Promise<{ name: string }>) => {
    const Name = async () => <b>{(await get()).name}</b>
    return (await visit(<Name />)).textContent
  }
  test('shared: a variable in the file gives the next visitor the member of the first', async () => {
    expect([await name(sharedWrong.getMember), await name(sharedRight.getMember)]).toEqual(['Ines', 'Ines'])
    visitor.id = 'm2'
    expect([await name(sharedWrong.getMember), await name(sharedRight.getMember)]).toEqual(['Ines', 'Kofi'])
  })
  test('store: `cache` forgets when the visit ends', async () => {
    const Count = async () => <b>{(await storeWrong.getCourses()).length}</b>
    await visit(<><Count /><Count /></>)
    expect(asked('courses')).toBe(1)
    await visit(<Count />)
    expect(asked('courses')).toBe(2)
    await storeRight.getCourses()
    expect(kept.cacheLife).toHaveBeenCalledWith('days')
  })
  test('down: the link waits for the member, or does not', async () => {
    for (const { default: Page } of [downWrong, downRight]) {
      const page = await visit(<Page />)
      expect(page).toHaveTextContent('KilnYour shelf: 14')
    }
    const first = async (page: ReactNode) => (await renderServer(page)).payload
    const link = '"children":"Kiln"'
    const wrong = await first(<downWrong.default />)
    const right = await first(<downRight.default />)
    // In the first part of the answer, or only after it.
    expect(right.split('\n').findIndex((row) => row.includes(link))).toBeLessThan(right.split('\n').findIndex((row) => row.includes('14')))
    expect(wrong.split('\n').filter((row) => row.includes(link) && row.includes('14'))).toHaveLength(1)
  })
  test('own: both show the courses; one asks over the network', async () => {
    const fetched = vi.spyOn(globalThis, 'fetch').mockImplementation(async () => Response.json([{ id: 'c1', title: 'Glazing', price: 60 }]))
    expect(await visit(<OwnWrong />)).toHaveTextContent('Glazing')
    expect(fetched).toHaveBeenCalledTimes(1)
    expect(await visit(<OwnRight />)).toHaveTextContent('Glazing')
    expect(fetched).toHaveBeenCalledTimes(1)
  })
})

describe('questions', () => {
  test('args: two equal objects are two questions', async () => {
    await visit(<ShelfPage />)
    expect(asked('member')).toBe(2)
  })
  test('inside: a new function each time remembers nothing', async () => {
    await visit(<ShelvesPage />)
    expect(asked('member')).toBe(2)
  })
})
