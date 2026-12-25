import { defineConfig, globalIgnores } from 'eslint/config'
import nextVitals from 'eslint-config-next/core-web-vitals'
import nextTs from 'eslint-config-next/typescript'

// Each folder may import only from folders listed before it:
// lib, components, engines, content, features, app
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
  content: ['@/features/**', '@/app/**'],
  engines: ['@/content', '@/content/**', '@/features/**', '@/app/**'],
}

export default defineConfig([
  ...nextVitals,
  ...nextTs,
  layer('lib', ['@/components/**', '@/engines/**', ...above.engines], 'lib must not depend on the rest of the app.'),
  layer('components', ['@/engines/**', ...above.engines], 'Components must not know about engines, lessons or screens.'),
  ...['viz', 'playground', 'progress'].map((name) => layer(`engines/${name}`, [...above.engines, '@/engines/**'], 'Engines must not know about lessons, screens or each other.')),
  layer('content', [...above.content, '@/components/**', '@/engines/**', '!@/engines/viz', '!@/engines/viz/scene-schema'], 'Lessons must not know about the interface.'),
  layer('features', above.features, 'Screens must not import routes.'),
  // These samples are wrong or unfinished on purpose.
  {
    files: ['src/content/lessons/*/samples/challenge/{starter,wrong}/**', 'src/content/lessons/*/samples/mistake-*-wrong.tsx', 'src/content/lessons/rules-of-react/samples/{orders-*,list-broken,playground,question-hooks}.tsx', 'src/content/lessons/controlled-uncontrolled/samples/form-3.tsx', 'src/content/lessons/derived-state/samples/basket-3.tsx', 'src/content/lessons/state-basics/samples/variable.tsx', 'src/content/lessons/higher-order-components/samples/question-spot.tsx', 'src/content/lessons/refs/samples/watch-1.tsx', 'src/content/lessons/how-react-renders/samples/slow-chart.tsx', 'src/content/lessons/keys-and-identity/samples/{guests-3,question-inside}.tsx', 'src/content/lessons/code-splitting/samples/{notes-2,notes-3,question-inside}.tsx', 'src/content/lessons/react-compiler/samples/{dashboard-ref,question-rule}.tsx', 'src/content/lessons/dynamic-composition/samples/question-factory.tsx', 'src/content/lessons/removing-effects/samples/{workout-1,workout-2,workout-3,playground,question-passes,question-loop}.tsx', 'src/content/lessons/reading-resources/samples/question-copy.tsx', 'src/content/lessons/composing-state/samples/copies.tsx', 'src/content/lessons/hydration/samples/{countdown-1,countdown-2}.tsx', 'src/content/lessons/imperative-handles/samples/question-spot.tsx'],
    rules: { '@typescript-eslint/no-unused-vars': 'off', 'react-hooks/static-components': 'off', 'react-hooks/rules-of-hooks': 'off', 'react-hooks/refs': 'off', 'react-hooks/immutability': 'off', 'react-hooks/globals': 'off', 'react-hooks/purity': 'off', 'react-hooks/set-state-in-effect': 'off', 'react/jsx-key': 'off' },
  },
  // Old code, shown to be read.
  { files: ['src/content/lessons/reading-old-react-code/samples/offer-form-1.tsx'], rules: { 'react/no-deprecated': 'off' } },
  { files: ['src/content/lessons/*/samples/challenge/{starter,wrong}/**', 'src/content/lessons/{memoization,efficient-context}/samples/mistake-stale-wrong.tsx', 'src/content/lessons/imperative-handles/samples/{mistake-list-wrong,question-list}.tsx', 'src/content/lessons/layout-effects/samples/mistake-loop-wrong.tsx', 'src/content/lessons/web-workers/samples/question-closure.tsx', 'src/content/guides/memoization-or-compiler/samples/locked-page.tsx'], rules: { 'react-hooks/exhaustive-deps': 'off' } },
  // Pages that are slow on purpose, and App Router layouts that rules written for the Pages Router misread.
  { files: ['src/content/lessons/bundles-and-assets/samples/{product-1,product-2,layout-3,question-chat}.tsx'], rules: { '@next/next/no-img-element': 'off', '@next/next/no-head-element': 'off', '@next/next/no-page-custom-font': 'off', '@next/next/no-before-interactive-script-outside-document': 'off' } },
  // These samples show folders that import from each other. Feature-Based Architecture has rules of its own, which its rules.test.ts runs.
  { files: ['src/content/lessons/{feature-based-architecture,layers-and-data-access,routes-and-app-shell,design-system-architecture,modular-frontend-architecture,monorepos-and-packages,micro-frontends}/samples/**', 'src/content/guides/features-or-layers/samples/**'], rules: { 'no-restricted-imports': 'off' } },
  { files: ['postcss.config.mjs'], rules: { 'import/no-anonymous-default-export': 'off' } },
  globalIgnores(['.next/**', 'out/**', 'next-env.d.ts', 'test-results/**', 'playwright-report/**']),
])
