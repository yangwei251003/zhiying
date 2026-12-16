import { paths } from '../docs/site/routes.mjs'
import { readFileSync, statSync } from 'node:fs'
import assert from 'node:assert/strict'
const html = readFileSync(new URL('../docs/site/index.html', import.meta.url), 'utf8')
assert.deepEqual([...html.matchAll(/data-index="(\d+)"/g)].map(m => +m[1]), paths.map((_, i) => i))
for (const steps of paths) {
  assert.ok(steps.length > 1)
  for (const entry of steps) {
    assert.ok(entry.length === 4 && entry.every(s => s.trim().length))
    const route = entry[0]
    assert.match(route, /^[\w[\]/-]+$/)
    const file = new URL('../src/app/' + route + '/page.tsx', import.meta.url)
    assert.ok(statSync(file).isFile() && statSync(file).size > 0, route)
  }
}
console.log('Verified page sources:', paths.flat().length)
