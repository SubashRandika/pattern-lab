// ui/build.ts, run with build(options)
import type { BuildOptions } from 'esbuild'

export const options: BuildOptions = {
  entryPoints: ['src/index.ts', 'src/region.tsx'],
  bundle: true,
  external: ['react'],
  format: 'esm',
  jsx: 'automatic',
  outdir: 'dist',
}
