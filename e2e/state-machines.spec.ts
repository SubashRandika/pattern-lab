import { expect, test } from '@playwright/test'
import { openPlayground, preview } from './playground-helpers'
import { checks, lessons, openChallenge, sample, tryCode } from './prove-helpers'

// The pretend upload and the festival's check run on timers, and the file field is a real one. Both are used here in Edge.

const lesson = lessons.find((l) => l.id === 'state-machines')!
const film = { name: 'harbour.mp4', mimeType: 'video/mp4', buffer: Buffer.from('a short film') }

test('a film is sent, paused, keeps the part on its way, resumes and is accepted', async ({ page }) => {
  test.setTimeout(60_000)
  await openPlayground(page, 'state-machines')
  const app = preview(page)
  await app.getByLabel('Your film').setInputFiles(film)
  const status = app.getByRole('status')
  await expect(status).toHaveText('Sending harbour.mp4: 20%')
  await app.getByRole('button', { name: 'Pause' }).click()
  await expect(status).toHaveText(/^Paused at \d+%$/)
  const paused = Number(/\d+/.exec((await status.textContent())!)![0])
  // The part on its way arrives a moment later, and the film stays paused.
  await expect(status).toHaveText(`Paused at ${paused + 10}%`)
  await page.waitForTimeout(1000)
  await expect(status).toHaveText(`Paused at ${paused + 10}%`)
  await expect(app.getByRole('button', { name: 'Resume' })).toBeVisible()
  await app.getByRole('button', { name: 'Resume' }).click()
  await expect(status).toHaveText('The festival is checking your film.', { timeout: 10_000 })
  await expect(app.getByRole('button')).toHaveCount(0)
  await expect(status).toHaveText('harbour.mp4 is in the festival.')
})

test('with bad Wi-Fi, three tries and no fourth', async ({ page }) => {
  await openPlayground(page, 'state-machines')
  const app = preview(page)
  await app.getByLabel('Bad Wi-Fi').check()
  await app.getByLabel('Your film').setInputFiles(film)
  const status = app.getByRole('status')
  for (const tryNumber of [1, 2]) {
    await expect(status).toHaveText(`The connection was lost. Try ${tryNumber} of 3.`)
    await app.getByRole('button', { name: 'Try again' }).click()
  }
  await expect(status).toHaveText('The connection was lost. Try 3 of 3.')
  await expect(app.getByRole('button', { name: 'Try again' })).toHaveCount(0)
  await app.getByRole('button', { name: 'Cancel' }).click()
  await expect(status).toHaveText('Choose the film you want to send.')
})

test('in the real sandbox, each wrong page fails its own check, and the solution passes', async ({ page }) => {
  test.setTimeout(120_000)
  await openChallenge(page, lesson)
  const failing = {
    'restarts-at-every-report': 'Choosing a film starts one upload, and its reports do not start it again',
    'paused-goes-on': 'A report on its way while paused keeps the film paused',
    'retries-for-ever': 'Three failed tries leave no fourth',
    'keeps-the-error': 'A new try has no old error, and Try again is gone once the film is sent',
    'stops-only-on-click': 'Leaving the page stops the upload, and the check',
  }
  for (const [file, name] of Object.entries(failing)) {
    await tryCode(page, sample(lesson, `challenge/wrong/${file}.tsx`), '6 of 7 checks pass')
    await expect(checks(page).getByRole('list', { name: 'Results of each check' }).getByRole('listitem').first()).toContainText(name)
  }
  await tryCode(page, sample(lesson, 'challenge/solution/submit-film.tsx'), 'All 7 checks pass')
})
