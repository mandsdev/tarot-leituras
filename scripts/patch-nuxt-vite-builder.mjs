import { readFile, writeFile } from 'node:fs/promises'

const builderPath = 'node_modules/@nuxt/vite-builder/dist/index.mjs'
const source = await readFile(builderPath, 'utf8')
const patched = source
  .replace('\t\tcss: { devSourcemap: !!nuxt.options.sourcemap.client },\n', '')
  .replace('\t\tcss: { devSourcemap: !!nuxt.options.sourcemap.server },\n', '')

if (patched !== source) {
  await writeFile(builderPath, patched)
}
