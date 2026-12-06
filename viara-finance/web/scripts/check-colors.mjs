import { readdir, readFile } from 'node:fs/promises'
import path from 'node:path'

const root = process.cwd()
const allowed = new Set(['src/index.css'])
const extensions = new Set(['.css', '.tsx', '.ts', '.html', '.jsx', '.js', '.svg', '.webmanifest'])
const violations = []

async function walk(directory) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    if (entry.name === 'node_modules' || entry.name === 'dist' || entry.name === 'test-results') continue
    const absolute = path.join(directory, entry.name)
    if (entry.isDirectory()) {
      await walk(absolute)
    } else if (extensions.has(path.extname(entry.name))) {
      const relative = path.relative(root, absolute).replaceAll(path.sep, '/')
      if (allowed.has(relative) || relative.startsWith('src/assets/')) continue
      const source = await readFile(absolute, 'utf8')
      const rawHex = /#[0-9a-fA-F]{3,8}\b/
      const rawRgb = /\brgba?\s*\([^)]*\)/
      const defaultColorClass = /(?:text|bg|border)-(?:blue|gray|grey|green|red|amber|violet|purple|slate|zinc|emerald|rose|indigo)-[0-9]+/
      if (rawHex.test(source) || rawRgb.test(source) || defaultColorClass.test(source)) {
        violations.push(relative)
      }
    }
  }
}

await walk(root)
if (violations.length) {
  console.error(`Raw colour values or Tailwind default colour classes found in:\n${violations.join('\n')}`)
  process.exit(1)
}
console.log('Colour token check passed.')
