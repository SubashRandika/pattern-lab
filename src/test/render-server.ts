import { createRequire } from 'node:module'
import { PassThrough } from 'node:stream'
import type { ReactNode } from 'react'

// Runs samples as Server Components, with the server renderer that Next.js brings along: React's own, in its production build.
// The payload it makes is what a browser would receive. Next.js itself does not run here.

type Reference = { id: string; chunks: string[]; name: string }
type Renderer = {
  registerClientReference(part: unknown, id: string, name: string): unknown
  registerServerReference(run: unknown, id: string, name: null): unknown
  renderToPipeableStream(tree: ReactNode, manifest: Record<string, Reference>, options: { onError(error: unknown): void }): { pipe(to: PassThrough): void }
}
type Reader = { createFromNodeStream(from: PassThrough, manifest: object): Promise<ReactNode> }

const load = createRequire(import.meta.url)
const compiled = 'next/dist/compiled/'

/** React for the server is a build of its own. Next.js chooses it by a condition; here the path is changed while it loads. */
function loadBuilds(): [Renderer, Reader] {
  const Module = load('node:module') as { _resolveFilename(request: string, ...rest: unknown[]): string }
  const resolve = Module._resolveFilename
  const mode = process.env.NODE_ENV
  Module._resolveFilename = function (request, ...rest) {
    const name = request.replace(compiled, '')
    return resolve.call(this, name === 'react' || name === 'react-dom' ? `${compiled}${name}/${name}.react-server.js` : request, ...rest)
  }
  Object.assign(process.env, { NODE_ENV: 'production' })
  try {
    return [load(`${compiled}react-server-dom-webpack/server.node.js`) as Renderer, load(`${compiled}react-server-dom-webpack/client.node.js`) as Reader]
  } finally {
    Module._resolveFilename = resolve
    Object.assign(process.env, { NODE_ENV: mode })
  }
}

const parts: Record<string, unknown> = {}
Object.assign(globalThis, { __next_require__: () => parts, __next_chunk_load__: async () => {} })
const [renderer, reader] = loadBuilds()

/** React's `cache` for the server. The one that `react` gives in a test remembers nothing: put this in its place with `vi.mock`. */
export const serverCache = (load(`${compiled}react/react.react-server.js`) as typeof import('react')).cache

/**
 * Renders `tree` as a server would. `client` names the parts whose file starts with 'use client': the server only refers to them.
 * `functions` names the Server Functions in it. The payload refers to them by name, and in the page they run.
 * `page` is what the browser makes of the payload, to give to `render`, `renderToString` or `hydrateRoot`.
 */
export async function renderServer(tree: ReactNode, client: Record<string, unknown> = {}, functions: Record<string, unknown> = {}) {
  const manifest: Record<string, Reference> = {}
  for (const [name, part] of Object.entries(client)) {
    parts[name] = part
    renderer.registerClientReference(part, name, name)
    manifest[`${name}#${name}`] = { id: name, chunks: [], name }
  }
  for (const [name, run] of Object.entries(functions)) {
    parts[name] = run
    renderer.registerServerReference(run, name, null)
  }
  const errors: string[] = []
  const out = new PassThrough()
  const copy = new PassThrough()
  let payload = ''
  out.on('data', (part) => { payload += part; copy.write(part) })
  const ended = new Promise((done) => out.on('end', done))
  renderer.renderToPipeableStream(tree, manifest, { onError: (error) => void errors.push(error instanceof Error ? error.message : String(error)) }).pipe(out)
  await ended
  copy.end()
  const moduleMap = Object.fromEntries(Object.keys(client).map((name) => [name, { '*': { id: name, chunks: [], name }, [name]: { id: name, chunks: [], name } }]))
  const serverModuleMap = Object.fromEntries(Object.keys(functions).map((name) => [name, { id: name, chunks: [], name }]))
  return { payload, errors, page: () => reader.createFromNodeStream(copy, { moduleMap, moduleLoading: null, serverModuleMap }) }
}
