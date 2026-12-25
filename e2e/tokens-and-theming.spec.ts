import { expect, test, type Page } from '@playwright/test'
import { samplePage } from './sample-helpers'

const samples = 'src/content/lessons/tokens-and-theming/samples'
const show = (file: string, name = 'Page', css = "''") => samplePage(samples, `
  import { createRoot } from 'react-dom/client'
  import { ${name} } from './${file}'
  import { print } from './print'
  import { styles } from './styles'
  import { tokens } from './tokens'
  createRoot(document.getElementById('root')).render(<><${name} /><style>{${css}}</style></>)
`)
const white = 'rgb(255, 255, 255)', black = 'rgb(11, 13, 18)', ink = 'rgb(21, 24, 30)', pink = 'rgb(242, 184, 174)'
const ground = (page: Page, colour: string) => expect(page.locator('body')).toHaveCSS('background-color', colour)

test('the desk follows the computer until somebody chooses, and the foyer stays light', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'dark' })
  await page.setContent(await show('desk-page', 'DeskPage'))
  await ground(page, black)
  await page.emulateMedia({ colorScheme: 'light' })
  await ground(page, white)

  await page.getByRole('button', { name: 'Lamps' }).click()
  await page.getByRole('radio', { name: 'Dark' }).check()
  await ground(page, black)
  const menu = page.getByRole('group', { name: 'Lamps' }), field = page.getByRole('textbox'), foyer = page.locator('section', { hasText: 'Next show' })
  await expect(menu).toHaveCSS('background-color', black)
  await expect(field).not.toHaveCSS('background-color', white)
  await expect(foyer).toHaveCSS('background-color', white)
  await expect(foyer).toHaveCSS('color', ink)

  await page.getByRole('radio', { name: 'As the computer' }).check()
  await ground(page, white)
  await page.emulateMedia({ colorScheme: 'dark' })
  await ground(page, black)
  await page.getByRole('radio', { name: 'Light' }).check()
  await ground(page, white)
})

test('without color-scheme, a text field stays white in the dark', async ({ page }) => {
  await page.setContent(await show('mistake-field-wrong'))
  await expect(page.getByRole('textbox')).toHaveCSS('background-color', white)
  await page.setContent(await show('mistake-field-right'))
  await expect(page.getByRole('textbox')).toHaveCSS('color', white)
  await expect(page.getByRole('textbox')).not.toHaveCSS('background-color', white)
})

test('a menu in the body has the theme of the page, unless it says its own', async ({ page }) => {
  for (const [file, colour] of [['mistake-portal-wrong', black], ['mistake-portal-right', white]] as const) {
    await page.setContent(await show(file, 'FoyerScreen', 'tokens + styles'))
    await page.evaluate(() => { document.documentElement.dataset.theme = 'dark' })
    await page.getByRole('button', { name: 'Languages' }).click()
    await expect(page.getByRole('list')).toHaveCSS('background-color', colour)
  }
})

test('a dark page is printed light', async ({ page }) => {
  await page.setContent(await show('desk-page', 'DeskPage', 'print'))
  await page.getByRole('radio', { name: 'Dark' }).check()
  await ground(page, black)
  await page.emulateMedia({ media: 'print' })
  await ground(page, white)
  await expect(page.getByRole('heading', { name: 'Winter Sky' })).toHaveCSS('color', ink)
})

test('when the system chooses the colours, only a border shows where the button is', async ({ page }) => {
  await page.emulateMedia({ forcedColors: 'active' })
  for (const [file, width] of [['mistake-edge-wrong', '0px'], ['mistake-edge-right', '2px']] as const) {
    await page.setContent(await show(file))
    const button = page.getByRole('button')
    await expect(button).toHaveCSS('border-top-width', width)
    const { back, body, edge } = await button.evaluate((element) => ({ back: getComputedStyle(element).backgroundColor, body: getComputedStyle(document.documentElement).color, edge: getComputedStyle(element).borderTopColor }))
    expect(back).toBe(white)
    if (width === '2px') expect(edge).toBe(body)
  }
})

test('a canvas is drawn again in the new colour, and an SVG drawing follows by itself', async ({ page }) => {
  await page.setContent(await show('sky-map', 'Page', 'tokens'))
  const star = () => page.locator('canvas').evaluate((canvas: HTMLCanvasElement) => [...canvas.getContext('2d')!.getImageData(21, 31, 1, 1).data])
  await expect.poll(star).toEqual([21, 24, 30, 255])
  await page.getByRole('button', { name: 'Dark' }).click()
  await expect.poll(star).toEqual([242, 184, 174, 255])

  await page.setContent(await show('star-chart', 'StarChart', 'tokens'))
  await page.evaluate(() => { document.documentElement.dataset.theme = 'dark' })
  await expect(page.locator('circle').first()).toHaveCSS('fill', pink)
})
