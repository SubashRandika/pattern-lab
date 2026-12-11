// Builds public/sandbox.html: one self-contained page that runs learner code. Run by predev and prebuild.
import { build } from 'esbuild'
import { mkdirSync, writeFileSync } from 'node:fs'

const { outputFiles } = await build({
  entryPoints: ['sandbox/runtime.ts'],
  bundle: true,
  minify: true,
  write: false,
  format: 'iife',
  target: 'es2022',
  // The development build of React gives learners its helpful warnings.
  define: { 'process.env.NODE_ENV': '"development"' },
  logLevel: 'error',
})
const script = outputFiles[0].text.replaceAll('</script', '<\\/script')

// No network, no other origins. Scripts must be inline, and eval is how learner modules are loaded.
const policy = "default-src 'none'; script-src 'unsafe-inline' 'unsafe-eval'; style-src 'unsafe-inline'; img-src data: blob:; font-src data:; media-src data: blob:"
const html = `<!doctype html>
<html lang="en"><head><meta charset="utf-8">
<meta http-equiv="Content-Security-Policy" content="${policy}">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Preview</title>
<style>body{margin:0;padding:12px;font-family:system-ui,sans-serif;color:#111;background:#fff}</style>
</head><body><div id="root"></div><script>${script}</script></body></html>
`
mkdirSync('public', { recursive: true })
writeFileSync('public/sandbox.html', html)
console.log(`public/sandbox.html: ${(html.length / 1024).toFixed(0)} KB`)
