const common = {
  composite: true,
  emitDeclarationOnly: true,
  outDir: 'types',
  rootDir: 'src',
  module: 'esnext',
  moduleResolution: 'bundler',
  jsx: 'react-jsx',
  strict: true,
}

// packages/wine/tsconfig.json
export const wine = { compilerOptions: common, include: ['src'] }

// apps/shop/tsconfig.json
export const shop = {
  compilerOptions: common,
  include: ['src'],
  references: [{ path: '../../packages/wine' }],
}

// tsconfig.json, at the top
export const root = { files: [], references: [{ path: 'apps/shop' }] }
