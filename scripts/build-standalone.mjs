import { build } from 'vite'
import { mkdir, writeFile } from 'node:fs/promises'

// Inline the desktop and résumé for a single file that works offline.
const { output } = await build({
  build: { write: false, assetsInlineLimit: 1000000 },
})
const html = output.find(file => file.fileName === 'index.html').source
const js = output.find(file => file.type === 'chunk').code
const css = output.find(file => file.fileName.endsWith('.css')).source
const preview = html
  .replace(/<script.*?<\/script>/, '')
  .replace(/<link rel="icon".*?>/, '')
  .replace(/<link rel="stylesheet".*?>/, () => '<style>' + css + '</style>')
  .replace('</body>', () => '<script type="module">' + js + '</script></body>')

await mkdir('previews', { recursive: true })
await writeFile('previews/KandariOS.html', preview)
