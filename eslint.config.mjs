import { defineConfig, globalIgnores } from 'eslint/config'
import nextVitals from 'eslint-config-next/core-web-vitals'
import nextTs from 'eslint-config-next/typescript'

// Each folder may import only from folders listed before it:
// lib, components, engines, content, features and prototypes, app
const layer = (folder, forbidden, message) => ({
  files: [`src/${folder}/**/*.{ts,tsx}`],
  rules: {
    'no-restricted-imports': ['error', { patterns: [
      { group: ['../*'], message: 'Use the @/ alias to import from another folder.' },
      { group: forbidden, message },
    ] }],
  },
})
const above = {
  features: ['@/app/**'],
  content: ['@/features/**', '@/prototypes/**', '@/app/**'],
  engines: ['@/content', '@/content/**', '@/features/**', '@/prototypes/**', '@/app/**'],
}

export default defineConfig([
  ...nextVitals,
  ...nextTs,
  layer('lib', ['@/components/**', '@/engines/**', ...above.engines], 'lib must not depend on the rest of the app.'),
  layer('components', ['@/engines/**', ...above.engines], 'Components must not know about engines, lessons or screens.'),
  ...['viz', 'playground', 'progress'].map((name) => layer(`engines/${name}`, [...above.engines, '@/engines/**'], 'Engines must not know about lessons, screens or each other.')),
  layer('content', [...above.content, '@/components/**', '@/engines/**', '!@/engines/viz', '!@/engines/viz/scene-schema'], 'Lessons must not know about the interface.'),
  ...['features', 'prototypes'].map((name) => layer(name, above.features, 'Screens must not import routes.')),
  { files: ['postcss.config.mjs'], rules: { 'import/no-anonymous-default-export': 'off' } },
  globalIgnores(['.next/**', 'out/**', 'next-env.d.ts', 'test-results/**', 'playwright-report/**']),
])
