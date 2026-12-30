import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'
import test from 'node:test'

const text = path => readFileSync(new URL(path, import.meta.url), 'utf8')
const html = text('../index.html')
const reader = html.match(/<dialog\b[^>]*id="density-reader"[^>]*>[\s\S]*?<\/dialog>/)?.[0]

test('the artwork opens the original notebook with accessible rule and map controls', () => {
  const button = html.match(/<button\b[^>]*id="density-open"[^>]*>/)?.[0]
  assert.match(button, /aria-haspopup="dialog"/)
  assert.match(button, /aria-controls="density-reader"/)
  assert.match(button, /aria-label="[^"]+"/)
  assert.match(reader, /aria-labelledby="reader-title"/)
  assert.match(reader, /<h2\b[^>]*id="reader-title"/)
  assert.match(reader, /<button\b[^>]*id="reader-close"/)
  assert.match(reader, /id="reader-rule"[^>]*aria-pressed="true"/)
  assert.match(reader, /id="reader-maps"[^>]*aria-pressed="false"/)
  assert.match(reader, /id="reader-page" src="\/math\/cubes\/sketch-6.jpg"/)
  assert.match(reader, /id="reader-grids" src="\/math\/cubes\/sketch-5.jpg"[^>]* hidden>/)
  assert.doesNotMatch(reader, /paper\.pdf|page-4\.png|reader-text/)
  assert.match(html, /id="density-open"[^>]*>\s*<span[^>]*><img src="\/math\/cubes\/sketch-6.jpg"/)
})

test('both reader pages match the JPEG streams of the original handwritten PDF', () => {
  // SHA-256 of Im5 and Im6 as embedded in Scanned Documents.pdf.
  const source = {
    5: '8cf0647adaa7569b3c487d387b0a9e273dfc1feb7a030e39283be69dfee86f82',
    6: '156a2565dca3dd6d980393350ee667021748d61078013a9464b76779492bb492',
  }
  for (const [n, hash] of Object.entries(source)) {
    const file = new URL(`../public/math/cubes/sketch-${n}.jpg`, import.meta.url)
    assert.equal(createHash('sha256').update(readFileSync(file)).digest('hex'), hash)
  }
})
