import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vitest/config'
import { reactCompilerSamples } from './src/test/react-compiler.mjs'

const src = fileURLToPath(new URL('./src', import.meta.url))

export default defineConfig({
  // The lesson The React Compiler runs its samples compiled, as an app with the compiler would.
  plugins: [reactCompilerSamples()],
  resolve: { alias: { '@': src, 'server-only': `${src}/test/empty.ts` } },
  test: { environment: 'jsdom', include: ['src/**/*.test.{ts,tsx}'], setupFiles: ['./src/test/setup.ts'], restoreMocks: true },
})
