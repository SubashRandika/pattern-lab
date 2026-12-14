// Compiles the samples of the lesson The React Compiler with the real compiler, so that its tests run what the compiler makes.
// Only that lesson's samples, and only in tests: the app itself is not compiled.
import { transformAsync } from '@babel/core'

const samples = /[\\/]lessons[\\/]react-compiler[\\/]samples[\\/][^?]+\.tsx$/

/**
 * Compiles one file. `events` lists what the compiler reported: `CompileSuccess` with `fnName` for each component or
 * hook it compiled, and `CompileError` for each one it left as written.
 * @param {string} code
 * @param {string} filename
 * @param {Record<string, unknown>} [options] More options for the compiler, such as { compilationMode: 'annotation' }.
 * @returns {Promise<{ code: string, map: unknown, events: Array<Record<string, any>> }>}
 */
export async function compile(code, filename, options = {}) {
  const events = []
  const result = await transformAsync(code, {
    filename, babelrc: false, configFile: false, sourceMaps: true,
    parserOpts: { plugins: ['jsx', 'typescript'] },
    plugins: [['babel-plugin-react-compiler', { target: '19', ...options, logger: { logEvent: (_, event) => events.push(event) } }]],
  })
  return { code: result?.code ?? code, map: result?.map, events }
}

export function reactCompilerSamples() {
  return {
    name: 'react-compiler-samples',
    enforce: 'pre',
    async transform(code, id) {
      if (!samples.test(id)) return null
      const { code: compiled, map } = await compile(code, id)
      return { code: compiled, map }
    },
  }
}
