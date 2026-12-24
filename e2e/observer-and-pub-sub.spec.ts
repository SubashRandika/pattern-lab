import { expect, test } from '@playwright/test'
import { samplePage } from './sample-helpers'

const samples = 'src/content/lessons/observer-and-pub-sub/samples'
type Probe = { heard: string[]; reported: string[]; tell: (train: string) => void; tellTrain: (train: string) => void }

test('a bus for all tabs reaches the other tab, and each tab hears an event once', async ({ context }) => {
  const body = await samplePage(samples, `
    import { createTabBus } from './create-tab-bus'
    const bus = createTabBus('trains'), heard = []
    bus.listen((train) => heard.push(train))
    window.probe = { heard, tell: bus.tell }
  `)
  // BroadcastChannel needs a page with an address.
  await context.route('**/railway', (route) => route.fulfill({ contentType: 'text/html', body }))
  const [one, other] = [await context.newPage(), await context.newPage()]
  for (const page of [one, other]) await page.goto('/railway')
  const heard = () => (window as unknown as { probe: Probe }).probe.heard
  await one.evaluate(() => (window as unknown as { probe: Probe }).probe.tell('IC 7'))
  await other.waitForFunction(() => (window as unknown as { probe: Probe }).probe.heard.length > 0)
  await other.evaluate(() => (window as unknown as { probe: Probe }).probe.tell('RE 2'))
  await one.waitForFunction(() => (window as unknown as { probe: Probe }).probe.heard.length > 1)
  expect(await one.evaluate(heard)).toEqual(['IC 7', 'RE 2'])
  expect(await other.evaluate(heard)).toEqual(['IC 7', 'RE 2'])
})

test('in a browser, a listener that fails is reported, and the next one hears the event', async ({ page }) => {
  await page.setContent(await samplePage(samples, `
    import { createBus } from './create-bus'
    import { listenToTrains, tellTrain } from './with-event-target'
    const bus = createBus(), heard = [], reported = []
    window.addEventListener('error', (event) => reported.push(event.error.message))
    bus.listen(() => { throw new Error('bus') })
    bus.listen((train) => heard.push('bus ' + train))
    listenToTrains(() => { throw new Error('target') })
    listenToTrains((train) => heard.push('target ' + train))
    bus.tell('IC 7')
    tellTrain('IC 7')
    window.probe = { heard, reported }
  `))
  const { heard, reported } = await page.evaluate(() => (window as unknown as { probe: Probe }).probe)
  expect(heard).toEqual(['bus IC 7', 'target IC 7'])
  expect(reported).toEqual(['bus', 'target'])
})
