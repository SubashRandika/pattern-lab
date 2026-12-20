import { expect, type Frame, type Page, test } from '@playwright/test'
import { openPlayground, preview } from './playground-helpers'

// jsdom has no View Transition API. What the lesson View Transitions says the browser animates is checked here, in Edge.

type Watched = Window & { animations?: string[] }

/** The preview's frame, with a watch on the animations of each view transition React starts in it. */
async function watchedPreview(page: Page): Promise<Frame> {
  const frame = await page.locator('iframe[title="Preview of your code"]').elementHandle().then((element) => element!.contentFrame())
  await frame!.evaluate(() => {
    const start = document.startViewTransition.bind(document)
    document.startViewTransition = ((options: StartViewTransitionOptions) => {
      const transition = start(options)
      void transition.ready.then(() => {
        ;(window as Watched).animations = document.getAnimations()
          .filter((a): a is CSSAnimation => a instanceof CSSAnimation)
          .map((a) => `${a.animationName} ${(a.effect as KeyframeEffect).pseudoElement}`)
      })
      return transition
    }) as typeof document.startViewTransition
  })
  return frame!
}

async function animationsOf(page: Page, frame: Frame, button: string) {
  await frame.evaluate(() => { delete (window as Watched).animations })
  await preview(page).getByRole('button', { name: button, exact: true }).click()
  await expect.poll(() => frame.evaluate(() => (window as Watched).animations !== undefined)).toBe(true)
  const animations = await frame.evaluate(() => (window as Watched).animations!)
  await frame.evaluate(() => new Promise((done) => setTimeout(done, 400))) // let the animation end
  return animations
}

test('the picture moves from the card to the page, and Next slides the pages', async ({ page }) => {
  await openPlayground(page, 'view-transitions')
  const frame = await watchedPreview(page)

  const opened = await animationsOf(page, frame, 'Tea bowl')
  expect(opened.some((a) => a.endsWith('::view-transition-group(picture-2)'))).toBe(true)
  await expect(preview(page).getByRole('heading', { name: 'Tea bowl' })).toBeVisible()

  const next = await animationsOf(page, frame, 'Next')
  expect(next.some((a) => a.startsWith('slide-to-left ::view-transition-old('))).toBe(true)
  expect(next.some((a) => a.startsWith('slide-from-right ::view-transition-new('))).toBe(true)
  await expect(preview(page).getByRole('heading', { name: 'Carriage clock' })).toBeVisible()

  const previous = await animationsOf(page, frame, 'Previous')
  expect(previous.some((a) => a.startsWith('slide-from-left ::view-transition-new('))).toBe(true)
})

test('for reduced motion, nothing animates, and the page still changes', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await openPlayground(page, 'view-transitions')
  const frame = await watchedPreview(page)

  expect(await animationsOf(page, frame, 'Tea bowl')).toEqual([])
  await expect(preview(page).getByRole('heading', { name: 'Tea bowl' })).toBeVisible()
  expect(await animationsOf(page, frame, 'Next')).toEqual([])
  await expect(preview(page).getByRole('heading', { name: 'Carriage clock' })).toBeVisible()
})
