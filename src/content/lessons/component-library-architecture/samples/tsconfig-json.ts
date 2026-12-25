// ui/tsconfig.json, used by the command `tsc`
export const tsconfig = {
  compilerOptions: {
    rootDir: 'src',
    outDir: 'dist',
    module: 'nodenext',
    target: 'es2022',
    jsx: 'react-jsx',
    declaration: true,
    strict: true,
  },
  include: ['src'],
}
