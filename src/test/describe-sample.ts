import { describe, TestRunner, vi } from 'vitest'

/** Runs a sample that holds tests, and says of each one whether it must pass or fail. Mock a module in `load` to give the sample a broken component. */
export function describeSample(name: string, load: () => Promise<unknown>, results: ('passes' | 'fails')[]) {
  describe(name, async () => {
    vi.resetModules()
    await load()
    const { tasks } = TestRunner.getCurrentSuite()
    if (tasks.length !== results.length) throw new Error(`"${name}" has ${tasks.length} tests, not ${results.length}`)
    tasks.forEach((task, i) => { if (task.type === 'test' && results[i] === 'fails') task.fails = true })
  })
}
