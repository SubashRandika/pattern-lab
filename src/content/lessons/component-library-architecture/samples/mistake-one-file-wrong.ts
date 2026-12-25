// ui/build.ts: everything in one file
import type { BuildOptions } from 'esbuild'

export const options: BuildOptions = {
  entryPoints: ['src/index.ts'],
  bundle: true,
  external: ['react'],
  format: 'esm',
  jsx: 'automatic',
  outfile: 'dist/index.js',
}
