// Builds the pages that run learner code, each self-contained: public/sandbox.html for playgrounds, and
// public/challenge.html, which can also check code. Run by predev and prebuild.
import { build } from 'esbuild'
import { mkdirSync, writeFileSync } from 'node:fs'

// No network, no other origins, and no form is ever sent. `default-src` does not cover forms, so they need their own rule. Scripts must be inline, and eval is how learner modules are loaded.
const policy = "default-src 'none'; script-src 'unsafe-inline' 'unsafe-eval'; style-src 'unsafe-inline'; img-src data: blob:; font-src data:; media-src data: blob:; form-action 'none'"

async function buildPage(source, page) {
  const { outputFiles } = await build({
    entryPoints: [source],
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
  const html = `<!doctype html>
<html lang="en"><head><meta charset="utf-8">
<meta http-equiv="Content-Security-Policy" content="${policy}">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Preview</title>
<style>body{margin:0;padding:12px;font-family:system-ui,sans-serif;color:#111;background:#fff}</style>
</head><body><div id="root"></div><script>${script}</script></body></html>
`
  mkdirSync('public', { recursive: true })
  writeFileSync(`public/${page}`, html)
  console.log(`public/${page}: ${(html.length / 1024).toFixed(0)} KB`)
}

await buildPage('sandbox/runtime.ts', 'sandbox.html')
await buildPage('sandbox/checks.ts', 'challenge.html')
