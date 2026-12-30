import { readFile, writeFile, readdir } from 'node:fs/promises'
import JSZip from 'jszip'
const root = 'skills/lino-slides/'
const archive = new JSZip()
async function pack(dir) {
  for (const f of await readdir(root + dir, { withFileTypes: true })) {
    if (f.name.startsWith('.') || f.name === 'node_modules') continue
    const path = dir + f.name
    if (f.isDirectory()) {
      await pack(path + '/')
      continue
    }
    if (
      !f.isFile() ||
      !(
        /^(agents|lib|scripts|examples)\/[\w.-]+$/.test(path) ||
        ['SKILL.md', 'LICENSE', 'package.json', 'package-lock.json'].includes(path)
      )
    )
      throw Error('Unexpected skill file ' + path)
    archive.file('lino-slides/' + path, await readFile(root + path), {
      date: new Date('2026-01-01T00:00:00Z'),
    })
  }
}
await pack('')
await writeFile(
  'dist/lino-slides.zip',
  await archive.generateAsync({ type: 'nodebuffer', compression: 'DEFLATE' }),
)
