import { expect, test } from '@playwright/test'
import { closeSections, openSections } from './lesson-helpers'
import { editor, openPlayground, output, preview, replaceCode } from './playground-helpers'

test('the lesson code runs, and edits change the preview', async ({ page }) => {
  await openPlayground(page)
  await expect(preview(page).getByRole('tabpanel')).toHaveText('The finished page')
  await preview(page).getByRole('tab', { name: 'Code' }).click()
  await expect(preview(page).getByRole('tabpanel')).toHaveText('The source code')
  await replaceCode(page, 'export function App() {\n  console.log("hello", { n: 1 })\n  return <h1>Changed</h1>\n}')
  await expect(preview(page).getByRole('heading', { name: 'Changed' })).toBeVisible()
  await expect(output(page)).toContainText('hello {n: 1}')
})

test('a syntax error names the file and line, and leads to it', async ({ page }) => {
  await openPlayground(page)
  await replaceCode(page, 'export function App() {\n  return <p>Fine</p>\n}\n\nconst broken = (1 +')
  const alert = page.getByRole('alert').filter({ hasText: 'Your code could not be read' })
  await expect(alert).toBeVisible()
  await alert.getByRole('button', { name: /Go to tabs\.tsx, line [56]/ }).click()
  await expect(editor(page)).toBeFocused()
})

test('a runtime error points at the right line', async ({ page }) => {
  await openPlayground(page)
  await replaceCode(page, 'function Broken(): never {\n  throw new Error("Out of milk")\n}\n\nexport function App() {\n  return <Broken />\n}')
  await expect(output(page)).toContainText('Error: Out of milk')
  await expect(output(page).getByRole('button', { name: 'tabs.tsx, line 2' }).first()).toBeVisible()
})

test('an error that a boundary catches is a message in the console, not an error of the code', async ({ page }) => {
  await openPlayground(page)
  await replaceCode(page, [
    "import { Component, type ReactNode } from 'react'",
    '',
    'class Boundary extends Component<{ children: ReactNode }, { failed: boolean }> {',
    'state = { failed: false }',
    'static getDerivedStateFromError() { return { failed: true } }',
    'render() { return this.state.failed ? <p>Caught</p> : this.props.children }',
    '}',
    '',
    'function Broken(): never {',
    'throw new Error("Out of milk")',
    '}',
    '',
    'export function App() {',
    'return <Boundary><Broken /></Boundary>',
    '}',
  ].join('\n'))
  await expect(preview(page).getByText('Caught')).toBeVisible()
  await expect(output(page)).toContainText('An error boundary caught Error: Out of milk')
  await expect(page.getByRole('main').getByRole('status').filter({ hasText: 'Up to date' })).toBeVisible()
})

test('only React can be imported', async ({ page }) => {
  await openPlayground(page)
  await replaceCode(page, "import _ from 'lodash'\nexport function App() { return <p>{String(_)}</p> }")
  await expect(output(page)).toContainText('This playground can only use React. It cannot load "lodash".')
})

test('edits are kept across pages and reloads, and reset brings back the original', async ({ page }) => {
  await openPlayground(page)
  await replaceCode(page, 'export function App() { return <p>Mine</p> }')
  await expect(page.getByText('Saved in this browser')).toBeVisible()
  await page.getByRole('link', { name: 'Previous' }).click()
  await page.getByRole('link', { name: 'Next section' }).click()
  await expect(preview(page).getByText('Mine')).toBeVisible({ timeout: 15_000 })
  await page.reload()
  await expect(preview(page).getByText('Mine')).toBeVisible({ timeout: 15_000 })
  await page.getByRole('button', { name: 'Reset' }).click()
  await page.getByRole('dialog').getByRole('button', { name: 'Reset' }).click()
  await expect(preview(page).getByRole('tabpanel')).toHaveText('The finished page')
  await expect(page.getByText('Original code')).toBeVisible()
  await page.reload()
  await expect(preview(page).getByRole('tabpanel')).toHaveText('The finished page', { timeout: 15_000 })
})

test('running your own change completes the section; just opening it does not', async ({ page }) => {
  await openPlayground(page)
  const nav = await openSections(page)
  await expect(nav.getByRole('link', { name: /Code Playground ?, not completed/ })).toBeVisible()
  await closeSections(page)
  await replaceCode(page, 'export function App() { return <p>Edited</p> }')
  await expect(preview(page).getByText('Edited')).toBeVisible()
  await openSections(page)
  await expect(nav.getByRole('link', { name: /Code Playground ?, completed/ })).toBeVisible()
})

test('a project with two files, run from the keyboard', async ({ page }) => {
  await openPlayground(page, 'state-reducer')
  await expect(preview(page).getByRole('button', { name: 'Power' })).toBeVisible()
  await page.getByRole('tab', { name: 'use-toggle.ts' }).click()
  await expect(editor(page)).toHaveAccessibleName('Code editor: use-toggle.ts')
  await editor(page).click()
  await page.keyboard.press('ControlOrMeta+End')
  await page.keyboard.insertText('\nconsole.log("from the hook file")')
  await page.keyboard.press('ControlOrMeta+Enter')
  await expect(output(page)).toContainText('from the hook file')
  await page.getByRole('tab', { name: 'switch.tsx' }).click()
  await expect(editor(page)).toContainText('limitReducer')
})

test('the panels can be resized by keyboard', async ({ page }) => {
  await openPlayground(page)
  const separator = page.getByRole('separator').first()
  const panel = page.locator('#code')
  const before = await panel.boundingBox()
  await separator.focus()
  for (let i = 0; i < 5; i++) await page.keyboard.press('ArrowLeft')
  expect((await panel.boundingBox())!.width).toBeLessThan(before!.width - 40)
})

test('on a phone, the editor and the preview are stacked and both have room', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 })
  await openPlayground(page)
  const code = (await page.locator('#code').boundingBox())!
  const result = (await page.locator('#preview').boundingBox())!
  expect(code.height).toBeGreaterThan(250)
  expect(result.height).toBeGreaterThan(150)
  expect(result.y).toBeGreaterThanOrEqual(code.y + code.height)
})
