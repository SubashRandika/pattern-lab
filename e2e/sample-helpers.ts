import { spawn } from 'node:child_process'
import { readFileSync } from 'node:fs'
import { basename } from 'node:path'
import { expect, test } from '@playwright/test'
import { build } from 'esbuild'

/** A page that renders the samples of a lesson with `entry`, after one change to the code of some of them. */
export async function samplePage(samples: string, entry: string, change: Record<string, [string, string]> = {}) {
  const { outputFiles } = await build({
    stdin: { contents: entry, resolveDir: samples, loader: 'tsx' },
    bundle: true, write: false, jsx: 'automatic', define: { 'process.env.NODE_ENV': '"production"' },
    plugins: [{ name: 'change', setup: ({ onLoad }) => onLoad({ filter: /samples[\\/][\w-]+\.tsx?$/ }, ({ path }) => {
      let contents = readFileSync(path, 'utf8').replaceAll('\r\n', '\n')
      const [from, to] = change[basename(path)] ?? ['', '']
      if (from && !contents.includes(from)) throw new Error(`${path} has no ${from}`)
      contents = contents.replaceAll(from, to || from)
      return { contents, loader: 'tsx' }
    }) }],
  })
  return `<!doctype html><html lang="en"><title>Sample</title><style>body { font: 16px sans-serif }</style><div id="root"></div><script>${outputFiles[0]!.text.replaceAll('</script', '<\\/script')}</script></html>`
}

type Suite = { specs: { title: string; ok: boolean }[]; suites?: Suite[]; file: string }
/** Runs some samples against the page at `url`, and says which tests passed. The key is the file and the name of the test. */
export async function runSamples(samples: string, url: string, files: string[]): Promise<Record<string, boolean>> {
  const child = spawn(process.execPath, ['node_modules/@playwright/test/cli.js', 'test', '-c', 'src/test/playwright-samples.config.ts', ...files.map((file) => `/${file}.spec.ts`)], {
    env: {
      ...process.env,
      // Playwright tells its workers who they are. The run inside must not hear it.
      ...Object.fromEntries(Object.keys(process.env).filter((name) => /^(TEST_|PW_|PWTEST|PLAYWRIGHT_)/.test(name)).map((name) => [name, undefined])),
      SAMPLES_DIR: samples, SAMPLES_OUT: test.info().outputPath(), SAMPLES_URL: url,
    },
  })
  let out = '', complaints = ''
  child.stdout.on('data', (part) => { out += part })
  child.stderr.on('data', (part) => { complaints += part })
  await new Promise((done) => child.on('close', done))
  if (!out.includes('"suites"')) throw new Error(out + complaints)
  const report = JSON.parse(out.slice(out.indexOf('{'))) as { suites: Suite[]; errors: { message: string }[] }
  expect(report.errors).toEqual([])
  return Object.fromEntries(report.suites.flatMap((suite) => suite.specs.map((spec) => [`${basename(suite.file, '.spec.ts')}: ${spec.title}`, spec.ok])))
}
